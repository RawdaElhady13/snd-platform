<script setup lang="ts">
import { ref } from "vue";
// import Swiper core and required modules
import { Navigation, Pagination } from "swiper/modules";
import { bg } from "~/core/manager/AssetsManager";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "swiper/vue";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import type { UserBannerResponse } from "~/interfaces/user/banners/banners.interface";

const modules = ref([Navigation, Pagination]);
const userBanners = ref<UserBannerResponse | null>(null);

const fetchUserBanner = () => {
  useAppFetch<UserBannerResponse>()
    .eventGetUserBanners()
    .then((response) => {
      userBanners.value = response;
    });
};
onMounted(() => {
  fetchUserBanner();
});
</script>

<template>
  <v-sheet class="main-header" theme="dark" color="transparent">
    <div class="swiper-wrap-container">
      <Swiper
        :slides-per-view="1.25"
        :modules="modules"
        :pagination="true"
        :loop="true"
        :centered-slides="true"
        :initial-slide="2"
        :space-between="20"
      >
        <SwiperSlide
          v-if="!userBanners || (userBanners && !userBanners.data.length)"
        >
          <v-card
            width="100%"
            min-height="25vh"
            class="pt-16 d-flex flex-column justify-center"
          >
          </v-card>
        </SwiperSlide>
        <SwiperSlide
          v-for="(userBanner, index) in userBanners?.data"
          :key="index"
        >
          <v-card
            width="100%" height="150px"
            class="pt-16 d-flex flex-column justify-center"
          >
            <template v-slot:image>
              <v-img :src="userBanner.image_path" position="top" cover></v-img>
            </template>
          </v-card>
        </SwiperSlide>
      </Swiper>
    </div>
  </v-sheet>
</template>

<style lang="scss">
.swiper-wrap-container {
  width: 100%;
  height: 300px;
  /* overflow: hidden; */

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
</style>
