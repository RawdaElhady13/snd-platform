<script setup lang="ts">
import { Value } from 'sass';
import type { ResponseData, ResponseWithValue } from '~/interfaces/response/response.interface';
import type { City, Country } from '~/interfaces/shared/shared.interface';


const formData = ref({
  service_id: 15,
  service_options: []
})



const date = ref(new Date());
const furnitureTypeTextInput = ref('');
const elementsNum = ref('');
const photo = ref(null);
const listItem = ref<string[]>([]);
const itemName = ref(null);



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
    <!-- <StaticWhyTrio /> -->
   <StaticWhyTrio2/>
   <StaticAboutUs2/>
    <StaticClientStatistics />
    <!-- <StaticAboutUs /> -->
    <StaticContactUsCardWithImage />
    <!-- <StaticTrackYourOrder /> -->
    <StaticServices />
    <StaticShippingFeature />
    <StaticOurServicesGallary />


    
      <div>
        <v-date-input label="Date input" variant="solo-filled"></v-date-input>
      </div>
  

   







    <!-- <v-dialog max-width="500">
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn v-bind="activatorProps" color="surface-variant" text="Open Dialog" variant="flat"></v-btn>
      </template>

      <template v-slot:default="{ isActive }">
        <v-card title="Dialog">
          <v-card-text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn text="Close Dialog" @click="isActive.value = false"></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog> -->



    <!-- <UserOrdersCardsCanceledOrderCard/>    -->
  </v-sheet>
</template>



<style lang="scss" scoped></style>