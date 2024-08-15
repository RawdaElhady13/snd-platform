<script setup lang="ts">
const dialog=ref(false);
const emit=defineEmits(['confirm'])
const confirm=()=>{
  dialog.value=false
  emit('confirm')
  
}
</script>


<template>
  <v-dialog v-model="dialog" max-width="500" >
    <template v-slot:activator="{ props: activatorProps }">
      <slot v-bind="activatorProps"></slot>
    </template>

    <template v-slot:default="{ isActive }">
      <v-card class=" pa-4 " title="">
        <h2 class="text-center mb-10">Are you sure ?</h2>
        <div class="d-flex justify-center align-center ga-10">
          <v-btn  rounded="lg" color="grey" @click="isActive.value = false">cancel</v-btn>
          <v-btn @click="$emit('confirm',dialog)" class="text-surface" rounded="lg" color="primary">confirm</v-btn>
        </div>
      </v-card>
    </template>
  </v-dialog>
</template>


<style scoped lang="scss">
</style>