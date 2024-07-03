<script setup>
const showDate = ref(false);

const showDatePickersHandling = () => {
  showDate.value = true;
};
</script>
<template>
  <label for="date" class="font-weight-medium">التاريخ</label>
  <v-text-field
    id="date"
    variant="solo-filled"
    class="mt-1"
    placeholder="من فضلك ادخل التاريخ"
  >
    <template v-slot:prepend-inner>
      <v-icon
        icon="mdi-calendar-range"
        color="primary"
        class="px-10 pointer"
        @click="showDatePickersHandling"
      >
      </v-icon>
    </template>
  </v-text-field>
  <v-date-picker v-if="showDate"></v-date-picker>
</template>

<style lang="scss" scoped></style>
