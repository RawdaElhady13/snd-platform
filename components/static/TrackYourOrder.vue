<script setup>

</script>
<template>
  <v-sheet :height="$vuetify.display.mobile ? '55vh' : '70vh' " class="track-your-order-section py-16">
    <v-container class="">
      <div class="tracking-container pt-16 pl-10" >
        <h2
          class="text-md-h4 text-sm-h5 text-h6 font-weight-bold"
        >
          تتبع شحنتك الان
        </h2>
        <div class="text-field">
          <input
            type="text"
            placeholder="Enter tracking number"
            class="text-md-h5 text-sm-h5 text-subtitle-2 "
          />
        </div>
      </div>
    </v-container>
  </v-sheet>
</template>

<style lang="scss" scoped>
.track-your-order-section {
  .v-container {
    direction: ltr;
    height: 100% !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
   

  //   &::before {
  //   content: "";
  //   display: flex;
  //   position: absolute;
  //   width: 11%;
  //   height: 50%;
  //   background: #001c2b;
  //   clip-path: polygon(100% 0, 100% 100%, 0% 100%);
  //   right: 30.5%;
  //   bottom: -2%;
  //   z-index: 99;
  // }

  .tracking-container {
    width: 100%;
    height: 100%;
    background: url('@/assets/img/bg/bg-10.png') no-repeat center;
    background-size: 100% 100%;
    text-indent: 60px;
    // left: 0;
    // top: 0;
    // clip-path: polygon(0% 0, 100% 0%, 70% 100%, 0% 100%);
    // background: linear-gradient(
    //   to bottom right,
    //   rgb(var(--v-theme-primary)) 50%,
    //   rgb(var(--v-theme-primary-darken))
    // );

    
    .text-field {
      width: 50%;
      max-width: 500px;
      height: 100px;
      background: #fff;
      clip-path: polygon(0% 0, 100% 0%, 80% 100%, 0% 100%);
      margin-top: 50px;
      display: flex;
      align-items: center;
      font-size: 20px;
      padding: 20px;
      input {
        border: none;
        outline: none;
      }
      // @include media-breakpoint-up(xs) {
      //   width: 70%;
      //   height: 65px;
      // }
      // @include media-breakpoint-up(sm) {
      //   width: 59%;
      //   height: 75px;
      // }
      // @include media-breakpoint-up(md) {
      //   width: 55%;
      //   height: 106px;
      // }
      // @include media-breakpoint-up(lg) {
      //   width: 50%;
      //   height: 106px;
      // }
      // @include media-breakpoint-up(xl) {
      //   width: 50%;
      //   height: 115px;
      // }
    }
    // @include media-breakpoint-up(xs) {
    //   width: 98%;
    //   height: 45vh;
    // }
    // @include media-breakpoint-up(sm) {
    //   width: 98%;
    //   height: 45vh;
    // }
    // @include media-breakpoint-up(md) {
    //   width: 95%;
    //   height: 50vh;
    // }
    // @include media-breakpoint-up(lg) {
    //   width: 85%;
    //   height: 55vh;
    // }
    // @include media-breakpoint-up(lg) {
    //   width: 85%;
    //   height: 55vh;
    // }
    // @include media-breakpoint-up(xl) {
    //   width: 100%;
    //   height: 60vh;
    // }
    // @include media-breakpoint-up(xxl) {
    //   width: 100%;
    //   height: 60vh;
    // }
  }
  }
}
</style>
