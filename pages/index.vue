<script setup lang="ts">
import { Value } from 'sass';


const formData = ref({
  service_id: 15,
  service_options: []
})



const date =ref(new Date());
const furnitureTypeTextInput=ref('');
const elementsNum=ref('');
const photo=ref(null);
const listItem=ref<string[]>([]);
const itemName=ref(null);

const values = [
        {
          "id": 55,
          "name": "f",
          "has_number": false
        },
        {
          "id": 56,
          "name": "werwerwe2",
          "has_number": true
        },
        {
          "id": 57,
          "name": "لا",
          "has_number": false
        }
      ]

</script>


<template>
  <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
    <StaticLandingPageHeader />
    <v-container>

      <BaseFormsPhoneTextField  />
      <BaseFormsDateTextField v-model="date" />
      <BaseFormsTextInputWithTextField :label="'Furniture Type'" :placeholder="'furniture type'"  v-model="furnitureTypeTextInput"/>
      <p>{{furnitureTypeTextInput}}</p>
      <BaseFormsNumberInputTextField :label="'Elements Number'" :placeholder="'Elements Number'"  v-model="elementsNum" />
      {{elementsNum}}
      <BaseFormsUploadPhotoTextField label="Upload Photo"  placeholder="please add photo" v-model="photo" />
      <BaseFormsSelectOptions label="Select" placeholder="test" :items="values"  v-model="itemName" />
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