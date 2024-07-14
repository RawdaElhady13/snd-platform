<script setup lang="ts">
import cardimg from "~/assets/img/cardimg.png";
import RoutesManager from "~/core/manager/RoutesManager";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";
defineProps<{
  userOrder: UserOrder;
}>();
</script>

<template>
<v-card
    class="mx-auto d-flex flex-column align-center mb-16"
    max-width="280"
    variant="elevated"
    rounded="lg"
     @click="goTo(RoutesManager.userOrderDetails.replace('__order_id__',$route.params.id.toString()))"
  >
    <v-img :src="userOrder.service.icon_path" width="100%" height="115px"></v-img>
    <v-chip
      color="success"
      variant="tonal"
      size="x-large"
      class="font-weight-bold mt-7"
      density="compact"
    >
      Approved
    </v-chip>

    <v-card-text class="text-center text-md-h5 text-h6">
      <span>رقم الطلب</span>
      <v-card-subtitle class="text-primary text-h6 font-weight-bold mt-2">
        {{userOrder.uid}}
      </v-card-subtitle>
    </v-card-text>

    <v-card-item class="pb-8 ">
      <template v-slot:prepend>
        <v-icon  size="20" icon="mdi-clock-outline" color="primary"></v-icon>
      </template>
      <span class="text-body font-weight-medium"> {{ userOrder.created_at }} </span>
    </v-card-item>
  </v-card>
</template>

<style lang="scss" scoped></style>
