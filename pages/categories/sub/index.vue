<script setup>
import { bg, heros } from "~/core/manager/AssetsManager";
const heroHeight = ref("400px");
</script>

<template>
  <v-sheet
    color="transparent"
    width="100%"
    min-height="100vh"
    class="categories-sub pt-15"
  >
    <v-container>
      <v-card
        :image="bg.bg_5"
        width="100%"
        height="50vh"
        class="d-flex align-end justify-end pa-10 text-surface"
      >
        <h1 class="text-md-h1 text-sm-h2 h1-shadow font-weight-bold">
          الخدمات الفرعيه
        </h1>
      </v-card>
    </v-container>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" sm="6" >
            <div class="pa-6 text-end">
              <h1 class="text-primary mb-5 mb-md-7 mb-lg-10 ">نقل ثقيل</h1>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">
                World-class education system with internationally recognised
                qualifications.
              </p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">
                Multicultural society promotes cross-cultural understanding.
              </p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">
                Safe and peaceful environment. Extensive support services for
                international students.
              </p>
              <!-- <v-btn
                text="اعرف اكتر"
                color="primary"
                width="220px"
                height="40px"
                class="text-surface mt-7 mt-lg-12"
                rounded="lg"
              >
              </v-btn> -->
              <base-gradient-btn class="mt-7 mt-lg-12">
              اعرف اكتر
            </base-gradient-btn>
            </div>
          </v-col>
          <v-col cols="12" sm="6">
            <div class="pa-6 h-100 d-flex align-center">
              <v-card
                :image="heros.hero_4"
                width="100%"
                :height="heroHeight"
                rounded="xl"
                elevation="0"
              ></v-card>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" sm="6">
            <v-card
              :image="heros.hero_5"
              width="100%"
              :height="heroHeight"
              elevation="0"
              rounded="xl"
            ></v-card>
          </v-col>
          <v-col cols="12" sm="6" >
            <div class="pa-6 text-end">
            <h1 class="text-primary mb-5 mb-md-7 mb-lg-10 ">نقل خفيف</h1>
            <p class="text-brand-color-text-muted mb-2 mb-lg-4">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. A deleniti, doloremque facere unde aut quos provident eaque quam quae dicta,</p>
             <p class="text-brand-color-text-muted mb-2 mb-lg-4"> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur</p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur
            </p>
            <!-- <v-btn
              text="اعرف اكتر"
              color="primary"
              width="220px"
              height="40px"
              class="text-surface"
              rounded="lg"
            >
            </v-btn> -->
            <base-gradient-btn class="mt-7 mt-lg-12">
              اعرف اكتر
            </base-gradient-btn>
          </div>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" sm="6" >
            <div class="pa-6 text-end">
            <h1 class="text-primary mb-5 mb-md-7 mb-lg-10">نقل سيارات</h1>
            <p class="text-brand-color-text-muted mb-2 mb-lg-4">
              World-class education system with internationally
              recognised qualifications.</p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">Multicultural society promotes cross-cultural</p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">understanding.</p>
             <p class="text-brand-color-text-muted mb-2 mb-lg-4"> Safe and peaceful environment. </p>
              <p class="text-brand-color-text-muted mb-2 mb-lg-4">Extensive support services for international students.
            </p>
            <!-- <v-btn
              text="اعرف اكتر"
              color="primary"
              width="220px"
              height="40px"
              class="text-surface"
              rounded="lg"
            >
            </v-btn> -->
            <base-gradient-btn class="mt-7 mt-lg-12">
              اعرف اكتر
            </base-gradient-btn>
          </div>
          </v-col>
          <v-col cols="12" sm="6">
            <v-card
              :image="heros.hero_6"
              width="100%"
              :height="heroHeight"
              rounded="xl"
              elevation="0"
            ></v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
  </v-sheet>
</template>

<style lang="scss">
.categories-sub {
  .h1-shadow {
    text-shadow: 2px 2px 4px rgb(var(--v-theme-primary));
  }
}
</style>
