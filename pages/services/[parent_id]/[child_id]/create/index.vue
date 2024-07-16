<script setup lang="ts">
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";
import type {
  Parent,
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface.ts";
import { heros } from '~/core/manager/AssetsManager';
import RoutesManager from "~/core/manager/RoutesManager";
const makeOrderStore = useMakeOrderStore();

const service = ref<UserServicesList | null>(null);
const route = useRoute();
const { fetchOrderOptions, fetchOrderService,  fetchOrderServiceParent } = useMakeOrderStore();

onMounted(() => {
  fetchOrderOptions(route.params.child_id.toString())
  fetchOrderService(route.params.child_id.toString())
  fetchOrderServiceParent(route.params.parent_id.toString());
});
</script>

<template>
  <v-sheet class="py-16">
    <v-container>
      <div v-if="makeOrderStore.optionsLoading" class="d-flex justify-center align-center my-16">
        <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
      </div>
      <div v-if="!makeOrderStore.optionsLoading && makeOrderStore.orderOptions &&  !!!makeOrderStore.orderOptions.data.length" class="d-flex align-center justify-center flex-column">
        <v-sheet color="transparent" width="100%" max-width="600" :height="$vuetify.display.smAndDown ? '400' : '600'">
          <v-img :src="heros.hero_11" width="100%" height="100%" contain> </v-img>
        </v-sheet>
        <BaseGradientBtn @click="goTo(RoutesManager.categories)" :ripple="false"> الخدمه غير متاحه </BaseGradientBtn>
      </div>
      <UserOrdersFormsCreateOrderForm />
    </v-container>
  </v-sheet>
</template>

<style scoped></style>
