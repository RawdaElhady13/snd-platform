<script setup>

import {icons } from "~/core/manager/AssetsManager";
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
     <v-sheet class="why-trio py-16">
    <v-container>
      <h1 class="text-center text-md-h2 text-sm-h3 text-h4 pb-16">
        ليه تريو ؟
      </h1>
      <v-row>
        <v-col class="mx-auto" cols="12" md="8">
          <v-row>
            <v-col
              cols="12"
              sm="6"
              md="4"
              v-for="(item, index) in info"
              :key="index"
            >
              <v-img
                :src="item.icon"
                width="75px"
                height="75px"
                class="mx-auto mb-5"
              ></v-img>
              <p class="text-center mx-auto">
                {{ item.description }}
              </p>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>



<style lang="scss" scoped>

</style>