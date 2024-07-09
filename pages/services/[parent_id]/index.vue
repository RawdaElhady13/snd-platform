<script setup lang="ts">
import { bg, heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
import type {
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface.ts";

const sharedStore = useSharedStore();
const loading = ref(false);
const heroHeight = ref("450px");
const serviceList = ref<UserServicesList[]>([]);
const route = useRoute();

const parentName = ref("");
const parentImage = ref("");
const isOdd = (num: number) => num % 2;

const fetchUserService = () => {
  loading.value = true;
  useAppFetch<UserServicesListResponse>()
    .eventGetUserService(route.params.parent_id.toString())
    .then((response) => {
      serviceList.value = response.data;

      if (!!serviceList.value.length) {
        parentName.value = serviceList.value[0].parent.name;
        parentImage.value = serviceList.value[0].parent.icon_path;
      }
    })
    .catch((error) => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};
onMounted(() => {
  fetchUserService();
});
</script>

<template>
  <v-container>
    <v-card
      theme="dark"
      width="100%"
      height="50vh"
      :image="parentImage"
      class="d-flex align-end justify-end pa-8"
    >
      <h1 class="text-h4 text-sm-h3 text-md-h2 text-lg-h1 shadow">
        {{ parentName }}
      </h1>
    </v-card>
  </v-container>
  <v-sheet class="service-list" v-for="(item, index) in serviceList">
    <v-sheet v-if="isOdd(index)" color="transparent" class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" md="6">
            <div class="pa-12 text-end">
              <h1 class="text-primary mb-10">{{ item.name }}</h1>
              <p class="mb-5">
                {{ item.description }}
              </p>
              <base-gradient-btn
                @click="
                  goTo(
                    RoutesManager.createOrder
                      .replace(
                        '__parent_id__',
                        $route.params.parent_id.toString()
                      )
                      .replace('__child_id__', item.id.toString())
                  )
                "
                class="mt-7 mt-lg-12"
              >
                اطلب الخدمه
              </base-gradient-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6">
            <v-card
              :elevation="0"
              width="100%"
              :height="$vuetify.display.mobile ? '250px' : heroHeight"
              rounded="lg"
            >
              <template v-slot:image>
                <v-img
                  :src="item.icon_path"
                  :cover="false"
                  :elevation="0"
                ></v-img>
              </template>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>

    <v-sheet v-else color="transparent" class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" md="6">
            <v-card
              :elevation="0"
              width="100%"
              :height="$vuetify.display.mobile ? '250px' : heroHeight"
              rounded="lg"
            >
              <template v-slot:image>
                <v-img
                  :src="item.icon_path"
                  :cover="false"
                  :elevation="0"
                ></v-img>
              </template>
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <div class="text-end pa-12">
              <h1 class="text-primary mb-10">{{ item.name }}</h1>
              <p class="mb-5">
                {{ item.description }}
              </p>
              <base-gradient-btn
                @click="
                  goTo(
                    RoutesManager.createOrder
                      .replace(
                        '__parent_id__',
                        $route.params.parent_id.toString()
                      )
                      .replace('__child_id__', item.id.toString())
                  )
                "
                class="mt-7 mt-lg-12"
              >
                اطلب الخدمه
              </base-gradient-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>
  </v-sheet>
  <div v-if="loading" class="d-flex justify-center align-center my-16">
    <v-progress-circular
      :size="50"
      color="primary"
      indeterminate
    ></v-progress-circular>
  </div>
</template>

<style lang="scss" scoped>
.shadow {
  text-shadow: 5px 5px 5px rgba(var(--v-theme-primary), 0.3);
  font-weight: bold;
}
</style>
