<script setup>
import { bg, heros } from "~/core/manager/AssetsManager";
const heroHeight = ref('400px')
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
        <h1 class="text-md-h1 text-sm-h2 h1-shadow font-weight-bold">الخدمات الفرعيه</h1>
      </v-card>
    </v-container>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" sm="6" class="d-flex flex-column align-start">
            <h1 class="text-primary">نقل ثقيل</h1>
            <p class="text-brand-color-text-muted my-10">
              World-class education system with internationally<br />
              recognised qualifications.<br />
              Multicultural society promotes cross-cultural<br />
              understanding.<br />
              Safe and peaceful environment. <br />
              Extensive support services for international students.
            </p>
            <v-btn
          text="اعرف اكتر"
          color="primary"
          width="220px"
          height="40px"
          class="text-surface "
          rounded="lg"
        >
        </v-btn>
          </v-col>
          <v-col cols="12" sm="6">
            <v-card :image="heros.hero_4" width="100%" :height="heroHeight" rounded="xl" elevation="0"></v-card>
          </v-col>
        </v-row>
   
      </v-container>
    </v-sheet>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" sm="6">
            <v-card :image="heros.hero_5" width="100%" :height="heroHeight" elevation="0" rounded="xl"></v-card>
          </v-col>
          <v-col cols="12" sm="6" class="d-flex flex-column align-end">
            <h1 class="text-primary  ">نقل خفيف</h1>
            <p class="text-brand-color-text-muted my-10 ">
              Students can work on and off-campus while <br />
              studying, with on-campus jobs conveniently <br />available within
              the university or college. Off-
            </p>
            <v-btn
          text="اعرف اكتر"
          color="primary"
          width="220px"
          height="40px"
          class="text-surface "
          rounded="lg"
        >
        </v-btn>
          </v-col>
        </v-row>
       
      </v-container>
    </v-sheet>
    <v-sheet class="py-16">
      <v-container>
        <v-row>
            <v-col cols="12" sm="6" class="d-flex flex-column align-start">
            <h1 class="text-primary  ">نقل سيارات</h1>
            <p class="text-brand-color-text-muted my-10">
                World-class education system with internationally<br />
              recognised qualifications.<br />
              Multicultural society promotes cross-cultural<br />
              understanding.<br />
              Safe and peaceful environment. <br />
              Extensive support services for international students.
            </p>
            <v-btn
          text="اعرف اكتر"
          color="primary"
          width="220px"
          height="40px"
          class="text-surface "
          rounded="lg"
        >
        </v-btn>
          </v-col>
          <v-col cols="12" sm="6">
            <v-card :image="heros.hero_6" width="100%" :height="heroHeight" rounded="xl" elevation="0"></v-card>
          </v-col>
        
        </v-row>
    
      </v-container>
    </v-sheet>
  </v-sheet>
</template>

<style lang="scss" >
.categories-sub{
    .h1-shadow{
        text-shadow:2px 2px 4px  rgb(var(--v-theme-primary));
    }

}

</style>
