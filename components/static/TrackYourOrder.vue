<script setup>
import { heros } from "~/core/manager/AssetsManager";
</script>
<template>
  <v-sheet class="track-your-order-section py-16">
    <v-container class="tracking-container">
      <h2
        class="text-md-h3 text-sm-h4 text-h5 pt-16 mt-16 pl-16 font-weight-bold"
      >
        تتبع شحنتك الان
      </h2>
      <v-text-field
        label="Enter tracking number"
        type="input"
        bg-color="#fff"
        class="text-field ma-16"
        max-width="550"
      ></v-text-field>
    </v-container>
  </v-sheet>
</template>

<style lang="scss">
.track-your-order-section {
  .tracking-container {
    width: 100%;
    height: 60vh;
    position: relative;
    clip-path: polygon(0% 0, 100% 0%, 0% 250%, 0% 0%);
    background: linear-gradient(
      to bottom right,
      rgb(var(--v-theme-primary)) 50%,
      rgb(var(--v-theme-primary-darken))
    );
    .text-field{
        clip-path: polygon(0% 0, 100% 0%, 0% 250%, 0% 0%);
        height: 200px;
    }


  }
  &::before {
    content: "";
    display: flex;
    position: absolute;
    width: 200px;
    height: 283px;
    background: #001C2B;
    clip-path: polygon(100% 0, 100% 0%, 100% 100%, 0 0%);
    left: 58%;
    top: 74%;
    transform: rotateX(180deg);
    z-index: 99;
    // @include media-breakpoint-up(sm){

    // }
    }
}
</style>
