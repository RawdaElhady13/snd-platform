<script setup lang="ts">
import type { Option } from '~/interfaces/provider/orders/order.interface';
import type { TruckDetailsList} from '~/interfaces/provider/Trucks/details.interface';
import type { TruckOption } from '~/interfaces/provider/Trucks/truck.interface';
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { OrderOption, OrderOptionsResponse } from '~/interfaces/user/orders/orderOptions.interface';
const route = useRoute()
const truckDetails=ref<TruckDetailsList[]>([])
const truckByIdOptions = ref<OrderOption[]>([])

const fetchTrucksOption = () => {
    useAppFetch<OrderOptionsResponse>().provider.eventGetDetailsOfTruck(route.params.id.toString()).then((response) => {
        truckByIdOptions.value = response.data
        response.data.options.forEach(item => {
                const obj = {
                option:item,
                value: item.native_value
            }    
                
            truckFormDataList.value.push(obj)
            
            
        });

    })
}
type truckFormData = {
    option: Option,
    value: null
}
const fetchTruckDetails = () => {
    useAppFetch<ResponseData<TruckOption>>().provider.eventGetTruckOfSubService(route.params.id.toString()).then((response) => {
        truckDetails.value = response.data
    })
}

const truckFormDataList = ref<truckFormData[]>([])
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
onMounted(() => {
    fetchTrucksOption()
    fetchTruckDetails()
})

const getItemImages = (orderOption: OrderOption, value: string[]) => {
    if (
        orderOption.type === "image" ||
        orderOption.type === "multi_image"
    ) {
        return value;
    }

    return undefined;
};
const getItemFiles = (orderOption: OrderOption, value: string[]) => {
    if (
        orderOption.type === "file" ||
        orderOption.type === "multi_file"
    ) {
        return value;
    }

    return undefined;
};

</script>


<template>
    <v-sheet class="py-16" color="transparent">
        <v-container>
            <v-row>

                <template v-for="(item, index) in truckByIdOptions">
                    <v-col cols="12" md="6">
                        <component :is="dynamicTextFieldComponent(item)" :placeholder="item.placeholder"
                            :label="item.name" :orderOptionValue="item" :items="getItemValues(item)"
                            :display-images="getItemImages(item, truckFormDataList[index].value)"
                            :display-files="getItemFiles(item, truckFormDataList[index].value)"
                            :required="item.is_required" v-model="truckFormDataList[index].value"
                            :isMultiple="item.type === 'multi_image' ? true : undefined">

                        </component>
                    </v-col>
                </template>
            </v-row>
        </v-container>
    </v-sheet>
</template>



<style scoped></style>