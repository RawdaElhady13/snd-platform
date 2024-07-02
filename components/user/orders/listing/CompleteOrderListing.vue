<script setup lang="ts">

import type { ResponseData } from '~/interfaces/response/response.interface';
import type { UserOrder } from '~/interfaces/user/orders/order.interface';



const status = ref('completed')
const page = ref(1)
const orders = ref<ResponseData<UserOrder> | null>(null);
const sharedStore = useSharedStore();
const loading = ref(false);




const fetchOrdersListing = () => {
  loading.value = true;
  useAppFetch<ResponseData<UserOrder>>()
    .eventGetUserOrder(status.value, page.value)
    .then((response) => {
      // has list
      if (orders.value) {
        orders.value.data.push(...response.data);
        orders.value.meta = response.meta;
        return;
      }

      // first time
      orders.value = response;
    })
    .catch((error) => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};

const loadMoreHandler = () => {
  if (!orders.value) return;

  // increament page value
  page.value++;

  // check if max page number is >= last_page set last_page value to current page
  if (orders.value.meta.current_page >= orders.value.meta.last_page) {
    console.log("in");
    page.value = orders.value.meta.last_page;
    return;
  }

  // fetch data of new page
  fetchOrdersListing();
};




onMounted(() => {
  fetchOrdersListing();
})

onMounted(() => {
  fetchOrdersListing();
})
</script>
<template>
 <v-sheet color="transparent" class="py-16">
    <v-row v-if="orders">
      <v-col cols="12" md="4" lg="3" sm="6" v-for="(order, index) in orders.data" :key="index">
        <UserOrdersCardsCompleteOrderCard :userOrder="order" />
      </v-col>
    </v-row>

    <div v-if="loading" class="d-flex justify-center align-center mb-10">
      <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
    </div>
        <!-- if currenty_page != last_page -->
        <div class="d-flex justify-center">
      <v-btn
        v-if="orders && orders.meta.current_page < orders.meta.last_page"
        class="load-more text-surface"
        @click="loadMoreHandler"
        color="primary"
        rounded="lg"
        size="large"
        >Load More</v-btn
      >
    </div>
  </v-sheet>
</template>

<style lang="scss" scoped></style>
