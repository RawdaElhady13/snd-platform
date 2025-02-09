<template>
    <v-sheet color="transparent" width="100%" class="py-16">
        <v-container>
            <div v-if="!loading" class="font-weight-bold mb-10 mt-16 d-flex align-center ga-1">
                <p>{{ $t('sub_service') }}</p>
                <v-icon color="primary" v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
                <v-icon color="primary" v-else>mdi-chevron-right</v-icon>
                <NuxtLink class="text-brand-color-text-default ">{{ truckService?.name }}</NuxtLink>
            </div>
            <v-card v-if="!loading && truckOptions.length" class="details-card px-10 py-16" variant="outlined" rounded="lg">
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

                    </v-row>
                    <v-col v-if="!loading && truckOptions.length" cols="12" md="6" class="mx-auto">
                        <v-btn type="submit" :loading="submitLoading" class="text-surface" color="primary" height="45"
                            rounded="lg" block>{{
                                $t('send') }}</v-btn>
                    </v-col>
                </v-form>
            </v-card>
            <div v-if="loading" class="d-flex align-center justify-center my-16">
                <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
            </div>
            <div v-if="!loading && (!truckOptions || !truckOptions.length)"
                class="d-flex align-center justify-center flex-column">
                <v-sheet color="transparent" width="100%" max-width="600"
                    :height="$vuetify.display.smAndDown ? '400' : '600'">
                    <v-img :src="heros.hero_11" width="100%" height="100%" contain> </v-img>
                </v-sheet>
                <BaseGradientBtn :ripple="false">{{ $t('unavailable_service') }}
                </BaseGradientBtn>
            </div>

        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from '~/core/manager/RoutesManager';
import type { ResponseData, ResponseWithValue } from '~/interfaces/response/response.interface';
import type { Truck } from '~/interfaces/shared/shared.interface';
import type { OrderOption, OrderOptionsResponse } from '~/interfaces/user/orders/orderOptions.interface';
import { heros } from '~/core/manager/AssetsManager';
import type { childServiceListResponse, ProviderChildService } from '~/interfaces/provider/services-list/servicesList.interface';
const route = useRoute()
const subService = ref<ProviderChildService[]>([])
const truckService = ref<ProviderChildService | null>(null)
const localePath = useLocalePath()
const submitLoading = ref(false)
const loading = ref(false)
const truckOptions = ref<OrderOption[]>([])
const makeOrderStore = useMakeOrderStore();
const { savedSelectImageComponentsData } = storeToRefs(makeOrderStore)
type truckFormData = {
    option: OrderOption
    value: null
}
const truckFormDataList = ref<truckFormData[]>([])
const addTruckForm = ref(null)
const router = useRouter()
const {t}=useI18n()



const fetchSubServices = () => {
    loading.value = true
    useAppFetch<childServiceListResponse>().provider.eventGetChildServices().then((response) => {
        subService.value = response.data
        truckService.value = subService.value.find(item => item.id.toString() == route.query.service_id) || null
    })

}
onMounted(() => {

    fetchSubServices()
})




const fetchTruckService = () => {
    loading.value = true
    // @ts-ignore
    useAppFetch<OrderOptionsResponse>().provider.eventGetTruckOptions(route.query.service_id).then((response) => {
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
    }).finally(() => {
        loading.value = false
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
    submitLoading.value = true;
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
        notifyAlert('success', t('add_truck_message'))
        router.push({
            path: localePath(ProviderRoutes.profile),
            query: { type: 'trucks' ,service_id:route.query.service_id},

        });
    }).finally(() => {
        submitLoading.value = false;
    });

};
onMounted(() => {
    fetchTruckService()
})
</script>

<style scoped>

.details-card {
    border: 1px solid rgb(var(--v-theme-primary));
    border-radius: 1em;
}
</style>