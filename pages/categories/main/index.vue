<script setup>
import { bg, heros } from "~/core/manager/AssetsManager";
const heroHeight = ref("450px");
</script>

<template>
  <v-container>
    <v-card
    theme="dark"
      width="100%"
      height="50vh"
      :image="bg.bg_4"
      class="d-flex align-end justify-end pa-8 "
    >
      <h1 class="text-h4 text-sm-h3 text-md-h2 text-lg-h1 shadow">
        الخدمات الرئيسية
      </h1>
    </v-card>
  </v-container>

  <v-sheet color="transparent" class="py-16">
    <v-container>
      <v-row>
        <v-col cols="12" sm="6">
          <div class="pa-12 text-end">
            <h1 class="text-primary mb-10">نقل اثاث</h1>
            <p class="mb-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque nisi iusto mollitia repudiandae dignissimos nulla illum
              officiis cupiditate modi praesentium officia quasi minima
              provident debitis numquam corrupti, voluptates quae error.
            </p>
            <p class="mb-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque nisi iusto mollitia repudiandae
            </p>
            <p class="mb-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
            <!-- <v-btn
              width="300"
              height="50"
              rounded="lg"
              color="primary"
              class="text-surface mt-10"
              >اعرف اكتر</v-btn -->
              <base-gradient-btn class="mt-7 mt-lg-12">
              اعرف اكتر
            </base-gradient-btn>
            
          </div>
        </v-col>

        <v-col cols="12" sm="6">
          <v-card
            width="100%"
            :height="heroHeight"
            :image="heros.hero_2"
            rounded="lg"
          >
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>

  <v-sheet color="transparent" class="py-16">
    <v-container>
      <v-row>
        <v-col cols="12" md="6">
          <v-card
            width="100%"
            :height="heroHeight"
            :image="heros.hero_3"
            rounded="lg"
          ></v-card>
        </v-col>
        <v-col cols="12" md="6">
          <div class="text-end pa-12">
            <h1 class="text-primary mb-10">تخزين</h1>
            <p class="mb-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque nisi iusto mollitia repudiandae dignissimos nulla illum
              officiis cupiditate modi praesentium officia quasi minima
              provident debitis numquam corrupti, voluptates quae error.
            </p>

            <!-- <v-btn
              width="300"
              height="50"
              rounded="lg"
              color="primary"
              class="text-surface mt-10"
              >اعرف اكتر</v-btn
            > -->
            <base-gradient-btn class="mt-7 mt-lg-12">
              اعرف اكتر
            </base-gradient-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style lang="scss" scoped>
.shadow {
  text-shadow: 5px 5px 5px rgba(var(--v-theme-primary), 0.3);
  font-weight: bold;
}
</style>
