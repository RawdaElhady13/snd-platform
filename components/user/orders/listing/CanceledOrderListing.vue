<script setup>

</script>



<template>
    <v-container>
    <v-row>
      <v-col cols="12" md="3" v-for="index in 10" :key="index">
        <UserOrdersCardsCanceledOrderCard/>
      </v-col>
    </v-row>
  </v-container>
</template>



<style lang="scss" scoped>

</style>