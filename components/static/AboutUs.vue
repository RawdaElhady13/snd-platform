<script setup>
import {  heros } from "~/core/manager/AssetsManager";
</script>

<template>
    <v-sheet color="transparent" class="about-us-container py-16">
    <v-container>
      <v-row >
        <v-col cols="12" sm="6" class="d-flex align-center justify-center">
          <v-img :src="heros.hero_1" width="75%" height="300px"></v-img>
        </v-col>
        <v-col cols="12" sm="6">
          <div class="text-end">
            <h1 class="about-us-h1">من نحن</h1>
            <p class="text-md-h6 text-subtitle-2 about-us-p">
              تريو هى شركه ناشئة تهدف الى تغير نموذج عمل القطاع اللوجيستى وتحوله
              من مفهوم "المواصلاتى" الى مفهوم الشريك<br />
              حيث تعمل الشركه على الوصول بنسبة نجاح تسليمات شحناتك الى 100% عن
              طريق تقديم عنصر تقنى وبشرى مميز<br />
              يساهم فى رفع مستوى المبيعات وخفض التكاليف وتحقيق اعلى نسبة رضاء
              لعملائك
            </p>
            <!-- <v-btn
              color="primary"
              text="اعرف اكتر"
              width="220px"
              height="48px"
              class="mt-16 text-surface font-weight-bold"
              rounded="lg"
            >
            </v-btn> -->
            <BaseGradientBtn >
              اعرف اكتر             
             </BaseGradientBtn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>



<style lang="scss" scoped>
.v-locale--is-ltr {
    .about-us-h1,
  .about-us-p {
    text-align: end;
  }
}
.v-locale--is-rtl{
    .about-us-h1,
  .about-us-p {
    text-align: start;
  }
}
.about-us {
  h1 {
    color: #012f47;
  }
}
</style>