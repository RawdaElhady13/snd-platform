<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { UserOrder } from '~/interfaces/user/orders/order.interface';



const getOrders = async (status: string) => {

  useAppFetch<ResponseData<UserOrder>>().eventGetUserOrder(status, 1)
    .then(response => {
      console.log(response.data)
    })
}


onMounted(() => {
  getOrders('completed');
})

</script>


<template>
  <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
    <StaticLandingPageHeader />
    <StaticWhyTrio />
    <StaticClientStatistics />
    <StaticAboutUs />
    <StaticContactUsCardWithImage />
    <StaticTrackYourOrder />
    <StaticServices />
    <StaticShippingFeature />
    <StaticOurServicesGallary />
  </v-sheet>
</template>



<style lang="scss" scoped></style>