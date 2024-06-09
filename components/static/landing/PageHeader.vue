<script setup>
import { ref } from "vue";
// import Swiper core and required modules
import { Navigation, Pagination } from "swiper/modules";
import { bg } from "~/core/manager/AssetsManager";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "swiper/vue";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const modules = ref([Navigation, Pagination]);

</script>

<template>
  <v-sheet class="main-header" theme="dark">
    <div class="swiper-wrap-container">
      <Swiper
        :slides-per-view="1"
        :modules="modules"
        navigation
        :pagination="true"
        :loop="true"
      >
        <SwiperSlide>
          <v-card
            width="100%"
            height="80vh"
            class="pt-16  d-flex flex-column justify-center"
            :image="bg.bg_1"
          >
            <v-container>
              <h1 class="text-md-h1 text-sm-h2 text-h3 font-weight-black pb-10">
                هل تريد ان تنضم لنا ؟
              </h1>
              <p class="text-md-h4 text-sm-h5 text-h6 pb-16">
                نوفر لك حلول التخزين والتوصيل السريع وتضمن
                <br />
                سلاسه عملياتك ورضاء عملائك
              </p>
              <!-- <v-btn
                color="primary"
                text="اكتشف الان"
                width="200px"
                height="51px"
                class="mt-16 text-surface font-weight-bold "
                rounded="lg"
              >
              </v-btn> -->
              <BaseGradientBtn>
                اكتشف الان
              </BaseGradientBtn>
            </v-container>
          </v-card>
        </SwiperSlide>
        <SwiperSlide>
          <v-card
            width="100%"
            height="80vh"
            class="pt-16 text-surface d-flex flex-column justify-center"
            :image="bg.bg_2"
          >
            <v-container>
              <h1 class="text-md-h1 text-sm-h2 text-h3 font-weight-black pb-10">
                هل تريد ان تنضم لنا ؟
              </h1>
              <p class="text-md-h4 text-sm-h5 text-h6 pb-16">
                نوفر لك حلول التخزين والتوصيل السريع وتضمن
                <br />
                سلاسه عملياتك ورضاء عملائك
              </p>
              <!-- <v-btn
                color="primary"
                text="اكتشف الان"
                width="260px"
                height="51px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn> -->
              <BaseGradientBtn>
                اكتشف الان
              </BaseGradientBtn>
            </v-container>
          </v-card>
        </SwiperSlide>
        <SwiperSlide>
          <v-card
            width="100%"
            height="80vh"
            class="pt-16 text-surface d-flex flex-column justify-center"
            :image="bg.bg_3"
          >
            <v-container>
              <h1 class="text-md-h1 text-sm-h2 text-h3 font-weight-black pb-10">
                هل تريد ان تنضم لنا ؟
              </h1>
              <p class="text-md-h4 text-sm-h5 text-h6 pb-16">
                نوفر لك حلول التخزين والتوصيل السريع وتضمن
                <br />
                سلاسه عملياتك ورضاء عملائك
              </p>
              <!-- <v-btn
                color="primary"
                text=""
                width="260px"
                height="51px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn> -->
              <BaseGradientBtn>
                اكتشف الان
              </BaseGradientBtn>
            </v-container>
          </v-card>
        </SwiperSlide>
      </Swiper>
    </div>
  </v-sheet>
  
</template>

<style lang="scss">
.swiper-wrap-container {
  width: 100%;
  overflow: hidden;

  img {
    width: 100%;
  }
  .swiper-button-next:after,
  .swiper-button-prev:after {
    content: "";
  }
  .swiper-pagination-bullet-active {
    background: #fff;
    width: 15px;
    height: 15px;
  }
  .swiper-pagination-bullet {
    width: 15px;
    height: 15px;
  }
  .swiper-pagination-horizontal {
    bottom: 46px;
  }
}

.v-locale--is-ltr {
  .swiper-button-next {
    width: 40px;
    height: 40px;
    background: url("@/assets/img/icons/icon-arrow-rounded-borderd-white.png")
      no-repeat center;
    background-size: contain;
    position: absolute;
    top: 90%;
    right: 12%;
  }
  .swiper-button-prev {
    width: 40px;
    height: 40px;
    background: url("@/assets/img/icons/icon-arrow-rounded-borderd-white.png")
      no-repeat center;
    background-size: contain;
    position: absolute;
    top: 90%;
    left: 12%;
    transform: rotate(180deg);
  }

}
.v-locale--is-rtl {
  .swiper-button-next {
    width: 40px;
    height: 40px;
    background: url("@/assets/img/icons/icon-arrow-rounded-borderd-white.png")
      no-repeat center;
    background-size: contain;
    position: absolute;
    top: 90%;
    left: 12%;
    transform: rotate(180deg);
  }
  .swiper-button-prev {
    width: 40px;
    height: 40px;
    background: url("@/assets/img/icons/icon-arrow-rounded-borderd-white.png")
      no-repeat center;
    background-size: contain;
    position: absolute;
    top: 90%;
    right: 12%;
  }
 
}

</style>
