<script setup>
import { heros } from "~/core/manager/AssetsManager";
</script>
<template>
  <v-sheet class="track-your-order-section py-16">
    <v-container class="tracking-container">
      <h2
        class="text-md-h3 text-sm-h4 text-h5 pt-md-16 pt-10 mt-md-16 mt-10 pl-md-16 pl-10 font-weight-bold"
      >
        تتبع شحنتك الان
      </h2>
      <div class="text-field">
        <input
          type="text"
          placeholder="Enter tracking number"
          class="text-md-h5 text-sm-h5 text-h6 font-weight-bold"
        />
      </div>
    </v-container>
  </v-sheet>
</template>

<style lang="scss">
.track-your-order-section {
  .tracking-container {
    width: 75%;
    height: 60vh;
    position: relative;
    clip-path: polygon(0% 0, 100% 0%, 70% 100%, 0% 100%);
    background: linear-gradient(
      to bottom right,
      rgb(var(--v-theme-primary)) 50%,
      rgb(var(--v-theme-primary-darken))
    );
    .text-field {
      width: 45%;
      height: 130px;
      background: #fff;
      clip-path: polygon(0% 0, 100% 0%, 80% 100%, 0% 100%);
      margin-top: 50px;
      display: flex;
      align-items: center;
      font-size: 29px;
      padding: 35px;
      input {
        border: none;
        outline: none;
      }
      @include media-breakpoint-up(xs) {
        width: 80%;
        height: 92px;
      }
      @include media-breakpoint-up(sm) {
        width: 59%;
        height: 92px;
      }
      @include media-breakpoint-up(md) {
        width: 55%;
        height: 106px;
      }
      @include media-breakpoint-up(lg) {
        width: 50%;
        height: 106px;
      }
      @include media-breakpoint-up(xl) {
        width: 50%;
        height: 115px;
      }
   
    }
    @include media-breakpoint-up(xs) {
        width: 98%;
        height: 45vh;
      }
    @include media-breakpoint-up(sm) {
        width: 98%;
        height: 45vh;
      }
      @include media-breakpoint-up(md) {
        width: 95%;
        height: 50vh;
      }
      @include media-breakpoint-up(lg) {
        width: 85%;
        height: 55vh;
      }
      @include media-breakpoint-up(lg) {
        width: 85%;
        height: 55vh;
      }
    @include media-breakpoint-up(xl) {
      width: 100%;
      height: 60vh;
    }
    @include media-breakpoint-up(xxl) {
      width: 100%;
      height: 60vh;
    }
  
    
   
    
  }
  &::before {
    content: "";
    display: flex;
    position: absolute;
    width: 180px;
    height: 220px;
    background: #001c2b;
    clip-path: polygon(100% 0, 100% 0%, 100% 100%, 0 0%);
    left: 63%;
    top: 56%;
    transform: rotateX(180deg);
    z-index: 99;
  
    @include media-breakpoint-up(xs){
      width: 125px;
        height: 207px;
        left: 52%;
        top: 48%;
    }
    @include media-breakpoint-up(sm){
      width: 134px;
      height: 240px;
      left: 61%;
      top: 47%;
    }
    @include media-breakpoint-up(md){
      width: 148px;
        height: 189px;
        left: 59%;
        top: 46%;
    }
    @include media-breakpoint-up(lg){
      width: 185px;
      height: 250px;
      left: 59%;
      top: 55%;
    }
    @include media-breakpoint-up(xl) {
      width: 177px;
        height: 235px;
        left: 63%;
        top: 57%;
    }

  


  }
}
</style>
