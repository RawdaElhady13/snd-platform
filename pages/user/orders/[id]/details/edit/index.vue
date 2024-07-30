<script setup lang="ts">
import { heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";
const makeOrderStore = useMakeOrderStore();

 const { fetchOrderOptions } = useMakeOrderStore();
 const {orderFormData,selectedChildService,latestSubmitOrder}=storeToRefs(makeOrderStore);

definePageMeta({ middleware: ["auth", "reorder"] });

const route = useRoute();
const fetchOrderDetails =async() => {
 await useAppFetch<ResponseWithValue<UserOrder>>()
    .eventGetUserOrder(route.params.id.toString())
    .then((response) => {
        console.log(response.data.options);
        latestSubmitOrder.value=response.data
        if(!selectedChildService.value)return
        //@ts-ignore
        selectedChildService.value= response.data.service
        fetchOrderOptions().then(()=>{

            response.data.options.forEach((item,index)=>{
             orderFormData.value[index].value=item.native_value
            })
        })
       
    });
};
onMounted(() => {
    fetchOrderDetails().then(()=>{
        
    })
});
</script>

<template>
  <v-sheet class="py-16">
    <v-container>
      <div
        v-if="makeOrderStore.optionsLoading"
        class="d-flex justify-center align-center my-16"
      >
        <v-progress-circular
          :size="50"
          color="primary"
          indeterminate
        ></v-progress-circular>
      </div>
      <div
        v-if="
          !makeOrderStore.optionsLoading &&
          makeOrderStore.orderOptions &&
          !!!makeOrderStore.orderOptions.data.length
        "
        class="d-flex align-center justify-center flex-column"
      >
        <v-sheet
          color="transparent"
          width="100%"
          max-width="600"
          :height="$vuetify.display.smAndDown ? '400' : '600'"
        >
          <v-img :src="heros.hero_11" width="100%" height="100%" contain>
          </v-img>
        </v-sheet>
        <BaseGradientBtn
          @click="goTo(RoutesManager.categories)"
          :ripple="false"
        >
          الخدمه غير متاحه
        </BaseGradientBtn>
      </div>
      <UserOrdersFormsEditOrderForm />
    </v-container>
  </v-sheet>
</template>

<style scoped></style>
