<script setup lang="ts">
import type { ResponseData } from "~/interfaces/response/response.interface";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";



const status = ref("pending");
const page = ref(1);
const orders = ref<ResponseData<UserOrder> | null>(null);
  const sharedStore=useSharedStore();

const fetchOrdersListing = () => {
  useAppFetch<ResponseData<UserOrder>>()
    .eventGetUserOrder(status.value, page.value)
    .then((response) => {
      orders.value = response;
    })
    .catch((error)=>{
      sharedStore.SET_ERROR(error)

    })
};

onMounted(() => {
  fetchOrdersListing();
});
</script>

<template>
  <v-container>
    <v-row v-if="orders">
      <v-col cols="12" md="4" sm="6" v-for="(order, index) in orders.data" :key="index">
        <UserOrdersCardsPendingOrderCard :userOrder="order" />
      </v-col>
    </v-row>
  </v-container>
</template>

<style lang="scss" scoped></style>
