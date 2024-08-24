<script setup>
import { heros } from "~/core/manager/AssetsManager";
</script>


<template>
  <v-sheet color="transparent" class="py-16">
    <v-container>
      <v-card
        class="pa-8 mb-5"
        variant="outlined"
        color="primary"
        rounded="lg"
        v-for="(item, index) in 5"
        :key="index"
      >
        <div class="ps-16">
          <h3 class="ps-10">title</h3>
        </div>
        <div class="d-flex">
          <div>
            <v-img width="100" height="100" :src="heros.hero_1"></v-img>
          </div>
          <div class="d-flex flex-column ga-7">
            <div class="d-flex align-start">
              <h4 class="text-black">رقم الطلب:</h4>
              <p class="font-size-regular text-black">ffff</p>
            </div>
            <div class="d-flex align-start">
              <h4 class="text-black">تاريخ الطلب:</h4>
              <p class="font-size-regular text-black">ryry</p>
            </div>
            <div class="d-flex align-start">
              <h4 class="text-black">من موقع:</h4>
              <p class="font-size-regular text-black">gjg</p>
            </div>
            <div class="d-flex align-start">
              <h4 class="text-black">الي موقع:</h4>
              <p class="font-size-regular text-black">gjgj</p>
            </div>
          </div>
        </div>
      </v-card>
    </v-container>
  </v-sheet>
</template>


<style scoped>
</style>