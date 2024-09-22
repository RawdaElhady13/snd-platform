<template>
    <v-sheet class="provider-order-details py-16">
        <v-container>
            <v-card variant="outlined" color="primary" class="px-10 py-16">
                <h3 class="text-primary text-center">تفاصيل الطلب</h3>
               
                <v-row>
                    <template v-for="(item, index) in unRepeatedOptions" :key="index">
                        <v-col cols="12" md="6">
                            <component :display-images="optionValuesList[index]"
                                :display-files="optionValuesList[index]" :disabled="true"
                                v-model="optionValuesList[index]" :label="item.name"
                                :is="dynamicTextFieldComponent(item)" :items="item.values" :orderOptionValue="item">
                            </component>
                        </v-col>
                    </template>
                </v-row>

            </v-card>

        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import type { ProviderOrder, ProviderOrderResponse, Option } from '~/interfaces/provider/orders/order.interface';
import type { OrderOption } from '~/interfaces/user/orders/orderOptions.interface';
const route = useRoute()
const orderDetails = ref<ProviderOrder | null>(null)
const optionValuesList = ref<any[]>([])
const unRepeatedOptions = ref<Option[]>([])
// const obj=ref({
//     1:{'route':route.params.status,'name':'الطلبات الجديده'},
//     2:{},
// })
definePageMeta({

})
const fetchOrderDetails = () => {
    useAppFetch<ProviderOrderResponse>().provider.eventGetOrder(route.params.id.toString() , route.params.status.toString()).then((response) => {
        orderDetails.value = response.data
        const ar: number[] = []
        const repeatedId: number[] = []
        const obj = {}

        for (const [index, item] of response.data.options.entries()) {

            // START SETTING THE OPTINS
            if (!ar.includes(item.id)) {
                ar.push(item.id)
                unRepeatedOptions.value.push(item)
            }
            // END SETTING THE OPTINS
        }
        for (const [index, item] of unRepeatedOptions.value.entries()) {

            // START SETTING THE UNREPEATED VALUES
            if (item.type == 'select' || item.type == 'multicheckbox') {
                optionValuesList.value.push(item.values.map((optionItem) => optionItem.id))
                continue;
            }
            if (item.type == 'multiselect') {
                console.log(item)
                optionValuesList.value.push(item.values)
                continue;
            }
            if (item.type == 'image') {
                console.log(item)
                optionValuesList.value.push([item.native_value])
                continue;
            }
            if (item.type == 'file') {
                console.log(item)
                optionValuesList.value.push([item.native_value])
                continue;
            }
            optionValuesList.value.push(item.native_value)
            // END SETTING THE UNREPEATED VALUES



            // START SETTING THE REPEATED VALUES
            if (item.type == 'multi_image') {

                const ar:any = [];
                response.data.options.forEach(option => {
                    if (option.id == item.id) {
                        ar.push(option.native_value)
                    }
                });
                optionValuesList.value[index] = [...ar]
                continue;
            }
            if (item.type == 'multi_file') {
                const ar:any = [];
                response.data.options.forEach(option => {
                    if (option.id == item.id) {
                        ar.push(option.native_value)
                    }
                });
                optionValuesList.value[index] = [...ar]
                continue;
            }
            // END SETTING THE REPEATED VALUES
        }

    })
}


onMounted(() => {
    fetchOrderDetails()
})
</script>

<style scoped></style>