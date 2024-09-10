<template>
  <v-card @click.self="handleOpenCardDetails"
    class="order-card mx-auto d-flex flex-column align-center text-center mb-1 pa-3 pointer" variant="elevated"
    rounded="lg">
    <div @click="handleOpenCardDetails">
      <div v-if="status === 'pending' && bids_count > 0" class="d-flex align-center justify-end w-100">
        <v-badge color="primary" :content="bids_count" text-color="white">
        </v-badge>
      </div>
      <p class="text-brand-color-text-default text-h6 font-weight-medium w-100">
        {{ name }}
      </p>
      <v-divider width="100%" color="primary" class="mt-5 mb-4" thickness="2"></v-divider>
      <p class="text-center text-h6 font-weight-medium mb-1 text-brand-color-text-muted">
        {{ $t('order_number') }}
      </p>
      <p class="text-primary text-h6 font-weight-medium mb-2">
        {{ id }}
      </p>

      <p class="text-body-1 d-flex align-center ga-2 font-weight-medium mb-5">
        <v-icon size="17" icon="mdi-clock-outline" color="primary"></v-icon>
        {{ date }}
      </p>

      <div class="img-wrap d-flex align-center justify-center py-3">
        <v-img :src="image" width="50%" height="100px"></v-img>
      </div>
    </div>
    <slot />
  </v-card>
</template>

<script setup lang="ts">
const props = defineProps<{
  status: string;
  name: string;
  id: string;
  date: string;
  image: string;
  bids_count: number;

}>();
const emits = defineEmits(['cardAction'])


const handleOpenCardDetails = () => {
  emits('cardAction')

  // if (props.status === "pending") {
  //   goTo(UserRoutes.orderOffers + props.order.id);
  // } else {
  //   goTo(
  //     UserRoutes.orderDetails.replace(
  //       "__order_id__",
  //       props.order.id.toString()
  //     )
  //   );
  // }
};

</script>

<style scoped>
.order-card {
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary)) !important;
}
</style>