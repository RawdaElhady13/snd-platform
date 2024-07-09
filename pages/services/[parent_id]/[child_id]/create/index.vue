<script setup lang="ts">
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";
import type {
  Parent,
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface.ts";

const service = ref<UserServicesList | null>(null);
const route = useRoute();

const fetchUserService = () => {
  useAppFetch<ResponseWithValue<UserServicesList>>()
    .eventGetUserServiceShow(route.params.child_id.toString())
    .then((response) => {
      service.value = response.data;
    });
};
onMounted(() => {
  fetchUserService();
});
</script>

<template>
  <v-sheet class="py-16">
    <v-container>
      <UserOrdersFormsCreateOrderForm
        v-if="service"
        :service="service"
      />
    </v-container>
  </v-sheet>
</template>

<style scoped></style>
