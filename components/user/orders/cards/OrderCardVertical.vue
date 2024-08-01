<template>
  <v-card
    @click="handleOpenCardDetails"
    class="order-card mx-auto d-flex flex-column align-center text-center mb-1 pa-3"
    max-width="280"
    variant="elevated"
    rounded="lg"
  >
    <div
      v-if="status === 'pending' && userOrder.bids_count > 0"
      class="d-flex align-center justify-end w-100"
    >
      <v-badge
        color="primary"
        :content="userOrder.bids_count"
        text-color="white"
      >
      </v-badge>
    </div>
    <p class="text-brand-color-text-default text-h6 font-weight-medium w-100">
      {{ userOrder.service.name }}
    </p>
    <v-divider width="70%" color="primary" class="mt-5 mb-4" thickness="2"></v-divider>
    <p class="text-center text-h6 font-weight-medium mb-1 text-brand-color-text-muted">رقم الطلب</p>
    <p class="text-primary text-h6 font-weight-medium mb-2">
      {{ userOrder.uid }}
    </p>

    <p class="text-body-1 d-flex align-center ga-2 font-weight-medium mb-5">
      <v-icon size="17" icon="mdi-clock-outline" color="primary"></v-icon>
      {{ userOrder.created_at }}
    </p>

    <v-img
      :src="userOrder.service.icon_path"
      width="75%"
      height="125px"
      contain
    ></v-img>
   
  </v-card>
</template>

<script setup lang="ts">
import RoutesManager from "~/core/manager/RoutesManager";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";

const props = defineProps<{
  userOrder: UserOrder;
  status: string;
}>();

const handleOpenCardDetails = () => {
  if (props.status === "pending") {
    goTo(RoutesManager.userOrderOffers + props.userOrder.id);
  } else {
    goTo(
      RoutesManager.userOrderDetails.replace(
        "__order_id__",
        props.userOrder.id.toString()
      )
    );
  }
};
</script>

<style lang="scss" scoped>
.order-card {
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary)) !important;
}
</style>
