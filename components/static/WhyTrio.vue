<script setup lang="ts">
import { icons } from "~/core/manager/AssetsManager";

const data = ref({
  0: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et",
    icon: icons.icon_1,
  },
  1: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
    icon: icons.icon_2,
  },
  2: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
    icon: icons.icon_3,
  },
  3: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
    icon: icons.icon_4,
  },
  4: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Id nostrum ullam eaque nisi vero distinctio odit! Omnis tenetur, tempore, sit iste quia pariatur explicabo placeat sequi beatae a accusantium earum.",
    icon: icons.icon_5,
  },
  5: {
    title: "Title Title",
    subtitle: "Lorem ipsum dolor sit amet.",
    icon: icons.icon_6,
  },
});
</script>
<template>
  <v-sheet class="why-trio py-16" color="transparent">
    <v-container>
      <h1 class="text-center font-weight-bold text-md-h3 text-h4 pb-8">
        why <span class="text-primary">TRIO....?</span>
      </h1>
      <h2
        class="h2-line text-center font-weight-regular text-md-h6 text-subtitle-1"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing
        <br />Nunc odio in et, lectus sit lorem id integer.
      </h2>
      <v-row class="mt-16">
        <v-col md="12" lg="10" cols="12" class="mx-auto">
          <v-row>
            <v-col sm="6" cols="12" v-for="item in data">
              <div
                class="card-box d-flex flex-column-reverse flex-md-row align-center ga-5 pa-5 mb-1 rounded-lg"
              >
                <div class="w-100 info text-center text-md-start">
                  <h2 class="font-weight-bold pb-1 truncate text-md-h5 text-h5">
                    {{ item.title }}
                  </h2>
                  <p
                    class="info-card-subtitle font-weight-medium truncate line-3 px-5 px-md-0"
                  >
                    {{ item.subtitle }}
                  </p>
                </div>
                <div class="info-card-img-wrap flex-grow-0 flex-shrink-0">
                  <v-img :src="item.icon" width="65px" height="65px"></v-img>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style scoped lang="scss">
.h2-line {
  line-height: 1.1;
}

.card-box {
  background-color: rgb(var(--v-theme-secondary));

  .info {
    .info-card-subtitle {
      height: 75px;
      line-height: 1.5;
    }
  }
}
</style>
