<script setup lang="ts">

import type { ResponseData } from '~/interfaces/response/response.interface';
import type { UserOrder } from '~/interfaces/user/orders/order.interface';



const status = ref('completed')
const page = ref(1)
const orders = ref<ResponseData<UserOrder> | null>(null);



const fetchOrdersListing = () => {

  useAppFetch<ResponseData<UserOrder>>().eventGetUserOrder(status.value, page.value)
  .then(response => {
    orders.value = response;
  })
}

onMounted(() => {
  fetchOrdersListing();
})
</script>
<template>
  <div>
    <v-row v-if="orders">
      <v-col cols="12" md="3"  v-for="(order, index) in orders.data" :key="index">
        <UserOrdersCardsCompletedOrderCard :userOrder="order" />
      </v-col>
    </v-row>
  </div>
</template>

<style lang="scss" scoped></style>
