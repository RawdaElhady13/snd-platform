<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { UserOrder } from '~/interfaces/user/orders/order.interface';



const status = ref('canceled')
const page = ref(1)
const orders = ref<ResponseData<UserOrder> | null>(null);
const sharedStore = useSharedStore();
const loading = ref(false);



const fetchOrdersListing = () => {

  loading.value = true;
  useAppFetch<ResponseData<UserOrder>>().eventGetUserOrder(status.value, page.value)
    .then(response => {
      orders.value = response;
    })
    .catch(error => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false

    })
}

onMounted(() => {
  fetchOrdersListing();
})
</script>



<template>
  <v-container>

    <v-row v-if="orders">
      <v-col cols="12" md="4" sm="6" v-for="(order, index) in orders.data" :key="index">
        <UserOrdersCardsCanceledOrderCard :userOrder="order" />
      </v-col>
    </v-row>
    <div v-if="loading" class="d-flex justify-center align-center ">
      <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
    </div>
  </v-container>
</template>



<style lang="scss" scoped></style>