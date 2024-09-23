<template>
    <v-sheet class="provider-order-details py-16">
        <v-container>
            <v-card variant="outlined" class="details-card px-10 py-16">
                <div class="w-100 d-flex flex-column align-center justify-center mb-10">
                    <h3 class="text-primary text-center head-line">تفاصيل الطلب</h3>
                    <v-img width="180" height="40" src="~/assets/img/accessories/acc-5.png"></v-img>
                </div>
                <div class="d-flex ga-7 align-center mb-16">
                    <v-avatar size="50" image="~/assets/img/avatar.png"></v-avatar>
                    <div class="d-flex flex-column">
                        <span class="user-name font-weight-bold">{{ orderDetails?.user.name }}</span>
                        <v-rating readonly :length="5" :size="25" :model-value="orderDetails?.user.avg_rate"
                            active-color="primary" empty-icon="mdi-star" color="grey-lighten-1" />
                    </div>
                </div>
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
                    <v-col class="mx-auto" cols="12" md="6">



<!-- 
                        <template v-if="$route.params.status === 'direct'">
                            <v-btn color="success">accept</v-btn>
                            <v-btn color="error">reject</v-btn>
                        </template>
                        <template v-if="$route.params.status === 'fresh'">
                            <v-btn> if target price has a price accept</v-btn>
                            <v-btn>  else add offer </v-btn>
                            <v-btn>share</v-btn>
                        </template>
                        <template v-if="$route.params.status === 'sent'">
                            <v-btn> offer open dialog to edit price </v-btn>
                            <v-btn>delete</v-btn>
                        </template>
                        <template v-if="$route.params.status === 'scheduled'">
                            <v-btn> start </v-btn>
                        </template>
                        <template v-if="$route.params.status === 'active'">
                            <v-btn>order complated</v-btn>
                        </template>
                        <template v-if="$route.params.status === 'complated'">
                            <v-btn> rate btn </v-btn>
                        </template> -->




                        <v-btn block
                            v-if="orderDetails?.service.is_target_price"
                            color="primary">قبول</v-btn>
                        <v-btn block
                            v-if="orderDetails?.status == 'pending'  && orderDetails.service.is_target_price">تقديم
                            سعر
                        </v-btn>


                    </v-col>
                    <v-col class="mx-auto">
                        <v-btn block v-if="orderDetails?.status == 'pending'">مشاركة</v-btn>
                    </v-col>


                    <v-col class=" mx-auto" cols="12" md="6">
                        <v-btn v-if="orderDetails?.status == 'sent'" block>الغاء الطلب</v-btn>
                    </v-col>
                    <v-col class=" mx-auto" cols="12" md="6">
                        <v-btn v-if="orderDetails?.status == 'in_progress'" block>بدأ الطلب</v-btn>
                    </v-col>
                    <!-- <v-col class=" mx-auto" cols="12" md="6">
                        <v-dialog max-width="500" v-if="orderDetails?.status == 'in_progress_live'">
                            <template v-slot:activator="{ props: activatorProps }">
                                <v-btn color="primary" block>تقييم الطلب</v-btn>
                            </template>

                            <template v-slot:default="{ isActive }">
                                <v-card title="Dialog">
                                    <v-card-text>
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                        incididunt ut labore et dolore magna aliqua.
                                    </v-card-text>

                                    <v-card-actions>
                                        <v-spacer></v-spacer>

                                        <v-btn text="Close Dialog" @click="isActive.value = false"></v-btn>
                                    </v-card-actions>
                                </v-card>
                            </template>
                        </v-dialog>
                    </v-col> -->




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
definePageMeta({middleware:['auth','snd-provider']})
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

                const ar: any = [];
                response.data.options.forEach(option => {
                    if (option.id == item.id) {
                        ar.push(option.native_value)
                    }
                });
                optionValuesList.value[index] = [...ar]
                continue;
            }
            if (item.type == 'multi_file') {
                const ar: any = [];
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

<style scoped lang="scss">
.details-card {
    border: 1px solid rgb(var(--v-theme-primary));
    border-radius: 1em;
}
</style>