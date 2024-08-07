<script setup lang="ts">
import { icons } from "~/core/manager/AssetsManager";

const data = ref({
  0: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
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
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
    icon: icons.icon_5,
  },
  5: {
    title: "Title Title",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing eli Nunc odio in et, lectus sit lorem id integer.",
    icon: icons.icon_6,
  },
});
</script>
<template>
  <v-sheet class="why-trio py-16">
    <v-container>
      <h2
        class="text-center font-weight-bold text-md-h3 text-sm-h4 text-h5 pb-8"
      >
        Why <span class="text-primary">TRIO ....?</span>
      </h2>
      <h3 class="text-center  font-weight-medium text-md-subtitle-1 text-subtitle-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        <br>Nunc odio in et, lectus sit lorem id integer.
      </h3>
      <v-row>
        <v-col md="9" cols="12" class="mx-auto">
          <v-row>
            <v-col md="6" cols="12" v-for="item in data">
              <div class="card-box">
                <v-row>
                  <v-col md="8" cols="12">
                    <div class="card-info">
                      <h3 class="font-weight-bold pb-1">{{ item.title }}</h3>
                      <span class="font-weight-medium ">{{ item.subtitle }}</span>
                    </div>
                  </v-col>
                  <v-col  md="4" cols="12" class="d-flex align-center justify-center">
                    <v-img :src="item.icon" width="75px" height="75px"></v-img>
                  </v-col>
                </v-row>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style scoped>
.card-box {
  background-color: #f4f6fa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
  padding: 25px;
  
}
</style>
