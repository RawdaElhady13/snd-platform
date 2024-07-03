<script setup>
const showDate = ref(false);

const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);

const date = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});

const showDatePickersHandling = () => {
  showDate.value = !showDate.value;
};
</script>
<template>
  <label for="date" class="text-h6 font-weight-medium">التاريخ</label>
  <v-text-field
    id="date"
    variant="solo-filled"
    class="mt-1"
    placeholder="من فضلك ادخل التاريخ"
    @click="showDatePickersHandling"
    v-model="date"
  >
    <template v-slot:prepend-inner>
      <v-icon icon="mdi-calendar-range" color="primary" class="px-10 pointer">
      </v-icon>
    </template>
  </v-text-field>
  <v-date-picker
    v-if="showDate"
    elevation="24"
    color="primary"
    show-adjacent-months
    v-model="date"
    title="SELECT DATE"
  ></v-date-picker>
</template>

<style lang="scss" scoped></style>
