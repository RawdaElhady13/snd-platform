<script setup lang="ts">

const date =ref(new Date());

</script>


<template>
  <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
    <StaticLandingPageHeader />
    <v-container>

      <BaseFormsPhoneTextField  />
      <BaseFormsDateTextField v-model="date" />
    </v-container>
   <StaticRequestCard/>
   <StaticApprovedProvider/>
    <StaticWhyTrio />
    <StaticClientStatistics />
    <StaticAboutUs />
    <StaticContactUsCardWithImage />
    <StaticTrackYourOrder />
    <StaticServices />
    <StaticShippingFeature />
    <StaticOurServicesGallary />
    
    
<!-- <UserOrdersCardsCanceledOrderCard/>    -->
  </v-sheet>
</template>



<style lang="scss" scoped></style>