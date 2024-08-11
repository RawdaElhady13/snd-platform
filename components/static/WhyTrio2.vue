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
      <v-row>
        <v-col md="12" lg="9" cols="12" class="mx-auto">
          <v-row>
            <v-col md="6" sm="6" cols="12" v-for="item in data">
              <div class="card-box">
                <v-row>
                  <v-col md="8" cols="12">
                    <div
                      class="info"
                      :class="
                        $vuetify.display.xs ? 'align-center' : 'align-start'
                      "
                    >
                      <h2 class="font-weight-bold pb-1 text-md-h5 text-h5">
                        {{ item.title }}
                      </h2>
                      <h3
                        class="font-weight-regular text-md-h6 text-h6 truncate line-4"
                        :class="
                          $vuetify.display.xs? 'text-center' : 'text-start'
                        "
                      >
                        {{ item.subtitle }}
                      </h3>
                    </div>
                  </v-col>
                  <v-col
                    md="4"
                    cols="12"
                    class="d-flex align-center justify-center"
                  >
                    <v-img :src="item.icon" width="70px" height="70px"></v-img>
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

<style scoped lang="scss">
.h2-line {
  line-height: 1.1;
}

.card-box {
  height: 80%;
  display: flex;
  background-color: #f4f6fa;
  margin-top: 50px;
  padding: 25px;
  border-radius: 10px;

  .info {
    display: flex;
    align-items: start;
    justify-content: center;
    flex-direction: column;

    h3 {
      line-height: 1.2;
    }
  }
}
</style>
