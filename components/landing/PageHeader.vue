<script setup>
import { ref } from "vue";
// import Swiper core and required modules
import { Navigation, Pagination } from "swiper/modules";
import { bg, icons, heros } from "~/core/manager/AssetsManager";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "swiper/vue";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const modules = ref([Navigation, Pagination]);
const info = ref({
  1: {
    description: "مرتجعاتك مجانيه ",
    icon: icons.icon_1,
  },
  2: {
    description:
      "مرتجعاتك مجانيهأسرع دورة تحصيل لتحقيق اعلى عائد على الاستثمار ",
    icon: icons.icon_2,
  },
  3: {
    description: "ضمان 100% علي شحنتك",
    icon: icons.icon_3,
  },
  4: {
    description: "وداعا للمحاولات والتحديثات الوهميه وكترة المرتجعات",
    icon: icons.icon_4,
  },
  5: {
    description: "مدير حساب خاص بك للمتابعه اللحظيه",
    icon: icons.icon_5,
  },
  6: {
    description:
      "التنسيق المسبق مع عملائك لضمان توصيل الشحنه فى الميعاد المطلوب",
    icon: icons.icon_6,
  },
});
</script>

<template>
  <v-sheet width="100%" class="main-header">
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
            class="pt-16 text-surface"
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
              <v-btn
                color="primary"
                text="اكتشف الان"
                width="260px"
                height="51px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn>
            </v-container>
          </v-card>
        </SwiperSlide>
        <SwiperSlide>
          <v-card
            width="100%"
            height="80vh"
            class="pt-16 text-surface"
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
              <v-btn
                color="primary"
                text="اكتشف الان"
                width="260px"
                height="51px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn>
            </v-container>
          </v-card>
        </SwiperSlide>
        <SwiperSlide>
          <v-card
            width="100%"
            height="80vh"
            class="pt-16 text-surface"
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
              <v-btn
                color="primary"
                text="اكتشف الان"
                width="260px"
                height="51px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn>
            </v-container>
          </v-card>
        </SwiperSlide>
      </Swiper>
    </div>
  </v-sheet>
  <v-sheet class="trio-info mx-auto" width="50%">
    <v-container class="why-trio">
      <h1 class="text-center text-md-h2 text-sm-h3 text-h4 pb-16">
        ليه تريو ؟
      </h1>
      <v-row>
        <v-col cols="12" md="4" v-for="(item, index) in info" :key="index">
          <v-img
            :src="item.icon"
            width="50%"
            height="50%"
            class="mx-auto mb-5"
          ></v-img>
          <p class="text-center w-50 h-50 mx-auto">{{ item.description }}</p>
        </v-col>
      </v-row>
    </v-container>
    <v-container class="about-us d-flex ga-16 ">
      <v-img :src="heros.hero_1" width="50%" height="100%"></v-img>
      <div class="w-50 h-100 text-end">
        <h1 class="about-us-h1">من نحن</h1>
        <p class="text-md-h6  text-subtitle-2 about-us-p">
          تريو هى شركه ناشئة تهدف الى تغير نموذج عمل القطاع اللوجيستى وتحوله من
          مفهوم "المواصلاتى" الى مفهوم الشريك<br> حيث تعمل الشركه على الوصول بنسبة
          نجاح تسليمات شحناتك الى 100% عن طريق تقديم عنصر تقنى وبشرى مميز<br> يساهم
          فى رفع مستوى المبيعات وخفض التكاليف وتحقيق اعلى نسبة رضاء لعملائك
        </p>
        <v-btn
                color="primary"
                text="اعرف اكتر"
                width="220px"
                height="48px"
                class="mt-16 text-surface font-weight-bold"
                rounded="lg"
              >
              </v-btn>
      </div>
    </v-container>
  </v-sheet>
</template>

<style lang="scss">
.swiper-wrap-container {
  width: 100%;
  overflow: hidden;
  img {
    width: 100%;
  }
  .v-container {
    padding: 115px;
    margin-right: 0;
    margin-left: 0;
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
  .about-us-h1 ,.about-us-p{
    text-align: end;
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
  .about-us-h1,.about-us-p{
    text-align: start;
  }
}
.trio-info {
    // &::before{
    //     width: 100px;
    //     height: 100px;
    //     background: url('@/assets/img/before-arrow.png') no-repeat center;
    //     background-size: contain;
    // }
  .v-container {
    margin-top: 190px;
  }

  .v-col-md-4 {
    padding-bottom: 120px;
  }
}
.about-us {
  h1 {
    color: #012f47;
  }
}
</style>
