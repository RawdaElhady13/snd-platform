<script setup lang="ts">


</script>
<template>
  <div>
    <v-row>
      <v-col cols="12" md="3" v-for="item in 10">
        <UserOrdersCardsCompletedOrderCard  />
      </v-col>
    </v-row>
  </div>
</template>

<style lang="scss" scoped></style>
