<template>
  <v-card
    class="mx-auto d-flex flex-column align-center mb-16"
    max-width="280"
    variant="elevated"
    rounded="lg"
  >
    <v-img :src="heros.hero_5" width="120px" height="120px"></v-img>
    <v-chip
      color="red"
      variant="tonal"
      size="x-large"
      class="font-weight-bold"
      density="compact"
    >
      Cancelled
    </v-chip>

    <v-card-text class="text-center text-md-h5 text-h6 ">
      <span>رقم الطلب</span>
      <v-card-subtitle class="text-primary text-h6 font-weight-bold mt-2">
        SND1568997
      </v-card-subtitle>
    </v-card-text>

    <v-card-item class="pb-8">
      <template v-slot:prepend>
        <v-icon icon="mdi-clock-outline" color="primary"></v-icon>
      </template>
      <span class="text-h6 "> {{ userOrder.created_at }} </span>
    </v-card-item>
  </v-card>
</template>

<script setup lang="ts">
import { heros } from "~/core/manager/AssetsManager";
import type { UserOrder } from '~/interfaces/user/orders/order.interface';

defineProps<{
  userOrder: UserOrder 
}>()

</script>

<style lang="scss" scoped></style>
