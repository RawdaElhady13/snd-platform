<script setup lang="ts">
import { heros } from "~/core/manager/AssetsManager";
</script>
<template>
  <v-sheet color="transparent" class="py-16">
    <v-container>
      <v-row>
        <v-col md="6" cols="12">
          <div class="d-flex flex-column ga-3">
            <BaseTitleSection first="About" second="TRIO....?" />
            <p class="text-md-h5 text-h6" color="grey">Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Molestiae soluta optio laboriosam! Veniam delectus soluta
              excepturi eveniet sunt blanditiis voluptas, ullam mollitia vitae
              dignissimos, reprehenderit ipsa, maxime deserunt. Est, fuga.</p>
          </div>
        </v-col>
        <v-col md="6" cols="12" class="mt-0">
          <div class="space d-block d-md-none my-16"></div>
          <div class="d-flex justify-center align-center">
            <v-img width="100%" height="400" :src="heros.hero_15" class="about-img" />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style scoped lang="scss">

</style>
