<script setup lang="ts">
import { heros } from "~/core/manager/AssetsManager";
</script>
<template>
  <v-sheet color="transparent" class="about-us">
    <v-container>
      <v-row>
        <!-- <v-col
          md="6"
          cols="12"
          :class="$vuetify.display.sm ? 'd-flex' : 'd-none'"
        >
          <img :src="heros.hero_14" class="about-img"/>
        </v-col> -->
        <v-col sm="6" cols="12">
          <div class="info">
            <h1 class="text-md-h4 text-h4 font-weight-bold info-h1">
              About <span class="text-primary">TRIO....?</span>
            </h1>
            <span class="text-md-h6 text-h6 truncate-5"
              >Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Molestiae soluta optio laboriosam! Veniam delectus soluta
              excepturi eveniet sunt blanditiis voluptas, ullam mollitia vitae
              dignissimos, reprehenderit ipsa, maxime deserunt. Est, fuga.</span
            >
          </div>
        </v-col>
        <v-col sm="6" cols="12">
          <img :src="heros.hero_14" class="about-img" />
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style scoped lang="scss">
.about-us {
  .info {
    width: 70%;
    padding-top: 70px;

    .info-h1 {
      padding-bottom: 50px;

      @include media-breakpoint-up(xs) {
        padding-bottom: 10px;
      }
      @include media-breakpoint-up(md) {
        padding-bottom: 40px;
      }
    }

    @include media-breakpoint-up(xs) {
      width: 100%;
      padding-top: 0px;
    }
    @include media-breakpoint-up(md) {
      width: 70%;
      padding-top: 70px;
    }
  }

  .about-img {
    width: 80%;
    height: 80%;
    object-fit: contain;
    @include media-breakpoint-up(xs) {
      width: 100%;
      height: 75%;
    }
    @include media-breakpoint-up(lg) {
      width: 80%;
      height: 80%;
    }
  }
}
</style>
