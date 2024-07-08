<template>
  <v-sheet class="py-16">
    <v-container>
      <UserOrdersCardsOrderOfferCardHorizontalWithDetailsBtn v-if="userOffer" :user-offer="userOffer" />
      <ProviderOrdersCardsAcceptAndRejectOrderCardHorizontal v-for="item in 5" />
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
// import { UserOrdersCardsOrderOfferCardHorizontalWithDetailsBtn } from "#build/components";
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOffer } from "~/interfaces/user/orders/order.interface";


const userOffer = ref<UserOffer | null>(null)

const route = useRoute();
const fetchOrderOffer = () => {
  useAppFetch<ResponseWithValue<UserOffer>>().eventGetUserOrder(route.params.id.toString())
  .then((response) => {
    userOffer.value = response.data;
  })
}
onMounted(() => {
  fetchOrderOffer();
})

</script>

<style scoped>
.half-shadow {
  box-shadow: 0 0 0 2px #fff, 3px 3px 10px #0000002a !important;
}
</style>
