<script setup lang="ts">
import type {
  Parent,
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface.ts";

const service = ref<UserServicesList | null>(null);
const route = useRoute();

const fetchUserService = () => {
  useAppFetch<UserServicesListResponse>()
    .eventGetUserService(route.params.parent_id.toString())
    .then((response) => {
      if (!!response.data.length) {
        service.value = response.data[0];
      }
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
