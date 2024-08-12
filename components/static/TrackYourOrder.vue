<script setup>
import { bg } from '~/core/manager/AssetsManager';
import vuetify from '~/plugins/vuetify';
import { icons } from '~/core/manager/AssetsManager';
import { accessories } from '~/core/manager/AssetsManager';
</script>
<template>
  <v-sheet class="py-16" color="transparent">
    <div class="search-bg">
      <v-row>
        <v-col cols="12" md="6">

          <div class="tracking-section pa-16 ">
            <div class="position-relative ">
              <BaseTitleSection first="Track" second="the shipment"  />
              <v-img :src="accessories.acc_4" class="track-arrow-img"></v-img>
            </div>
            <div class="">
              <v-text-field min-height="25" placeholder="enter tracking number" class="w-16" text-color="primary"
                variant="solo-filled"></v-text-field>
              <v-btn class="arrow-btn"> </v-btn>
            </div>
          </div>

        </v-col>
      </v-row>
    </div>


  </v-sheet>
</template>

<style lang="scss" scoped>
.search-bg {
  width: 100%;
  height: 67vh;
  background-size: 100%;

  

  .arrow-btn {
    width: 20%;
    height: 20%;
    background: url('@/assets/img/icons/arrow-btn.png') center no-repeat;
  }

  .tracking-section {
    display: flex;
    flex-direction: column;
    gap: 150px;
    .track-arrow-img {
      width: 80px;
      height: 80px;
    position: absolute;
    top: 10px;
    left: 350px;
   
  }
  }
}
</style>
