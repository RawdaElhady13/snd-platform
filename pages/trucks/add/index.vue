<template>
    <v-sheet color="transparent" width="100%" class="py-16">
        <v-container>
            <v-form ref="addTruckForm" @submit.prevent="submit">
                <v-row>
                    <template v-for="(item, index) in truckOptions" :key="index">
                        <v-col cols="12" md="6">
                            <component :is="dynamicTextFieldComponent(item)" :items="getItemValues(item)"
                                :required="item.is_required" v-model="truckFormDataList[index].value"
                                :isMultiple="item.type === 'multi_image' ? true : undefined"
                                :placeholder="item.placeholder" :orderOptionValue="item" :label="item.name">
                            </component>
                        </v-col>
                    </template>
                    <v-col></v-col>
                    <v-col cols="12" md="6" class="mx-auto">
                        <v-btn type="submit" :loading="loading" class="text-surface" color="primary" height="45"
                            rounded="lg" block>ارسال</v-btn>
                    </v-col>
                </v-row>
            </v-form>
        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from '~/core/manager/RoutesManager';
import type { ResponseData, ResponseWithValue } from '~/interfaces/response/response.interface';
import type { Truck } from '~/interfaces/shared/shared.interface';
import type { OrderOption, OrderOptionsResponse } from '~/interfaces/user/orders/orderOptions.interface';
const route = useRoute()
const localePath = useLocalePath()
const loading = ref(false)
const truckOptions = ref<OrderOption[]>([])
const makeOrderStore  = useMakeOrderStore();
const { savedSelectImageComponentsData } = storeToRefs(makeOrderStore)
type truckFormData = {
    option: OrderOption
    value: null
}
const truckFormDataList = ref<truckFormData[]>([])
const addTruckForm = ref(null)
const router = useRouter()

const fetchTruckService = () => {
    // @ts-ignore
    useAppFetch<OrderOptionsResponse>().provider.eventGetTruckOfSubService(route.query.service_id).then((response) => {
        truckOptions.value = response.data;
        truckOptions.value.forEach(item => {
            const optionObj: truckFormData = {
                option: item,
                value: null
            }
            truckFormDataList.value.push(optionObj)

            if (item.type === 'image' || item.type === 'multi_image') {
                savedSelectImageComponentsData.value[item.id] = {
                    base64: [],
                    images: [],
                    files: [],
                }
            }

        });
    })
}

const getItemValues = (orderOption: OrderOption) => {
    if (
        orderOption.type === "select" ||
        orderOption.type === "multiselect" ||
        orderOption.type === "collected_or_paid" ||
        orderOption.type === "multicheckbox"
    ) {
        return orderOption.values;
    }

    return undefined;
};
const submit = async () => {
    if (!addTruckForm.value) return
    //@ts-ignore
    const { valid } = await addTruckForm.value.validate();
    if (!valid) return
    loading.value = true;
    const fd = new FormData();
    //@ts-ignore
    fd.append("service_id", route.query.service_id);

    for (const [i, data] of truckFormDataList.value.entries()) {

        if (!data.value || (Array.isArray(data.value) && !data.value.length)) continue;

        fd.append(`service_options[${i}][option_id]`, data.option.id.toString());

        if (Array.isArray(data.value) && (data.option.type === 'multicheckbox')) {
            data.value.forEach((item, index) => {
                fd.append(`service_options[${i}][option_values][${index}][option_value_id]`, item);
            });
            continue;
        }
        if (Array.isArray(data.value) && (data.option.type === 'multiselect')) {
            data.value.forEach((item, index) => {
                fd.append(`service_options[${i}][option_values][${index}][option_value_id]`, item.id);
                fd.append(`service_options[${i}][option_values][${index}][quantity]`, item.quantity);
            });
            continue;
        }
        if (data.option.type === 'select') {
            fd.append(`service_options[${i}][option_values][0][option_value_id]`, data.value);
            continue;
        }


        if (Array.isArray(data.value) && (data.option.type === 'multi_image' || data.option.type === 'image')) {
            data.value.forEach((item, index) => {
                fd.append(`service_options[${i}][native_value][${index}]`, item);
            });
            continue;
        }
        if (Array.isArray(data.value) && (data.option.type === 'file')) {
            data.value.forEach((item, index) => {
                fd.append(`service_options[${i}][native_value][${index}]`, item);
            });
            fd.append(`service_options[${i}][type]`, data.option.type);
            continue;
        }

        if (data.option.type === "location") {
            fd.append(`service_options[${i}][native_value]`, JSON.stringify(data.value));
            continue;
        }


        fd.append(`service_options[${i}][native_value]`, data.value);
    }

    await useAppFetch<ResponseWithValue<Truck>>().provider.eventAddTruck(fd).then((response) => {
        notifyAlert('success', response.meta.message)
        router.push({
            path: localePath(ProviderRoutes.profile),
            query: { type: 'trucks' },
        });
    }).finally(() => {
        loading.value = false;
    });

};
onMounted(() => {
    fetchTruckService()
})
</script>

<style scoped></style>