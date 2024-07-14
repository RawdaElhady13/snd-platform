<script setup lang="ts">
import VueDatePicker from "@vuepic/vue-datepicker";

const props = defineProps([
  "modelValue",
  "required",
  "label",
  "placeholder",
  "isMultiple",
  "items",
  'disabled'
]);
const emit = defineEmits(["update:modelValue"]);

const date = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});

const format = (dateValue: Date) => {
  const day = dateValue.getDate();
  const month = dateValue.getMonth() + 1;
  const year = dateValue.getFullYear();

  return (date.value = `${year}-${month}-${day}`);
};

const requiredRule = () => {
  if (!props.required) return [];

  return [(v: any) => !!v || "required"];
};
</script>
<template>
  <label class="text-h6 font-weight-medium">{{ props.label }}</label>
  <vue-date-picker
    text-input
    :format="format"
    v-model="date"
    :placeholder="props.placeholder"
    :rules="requiredRule()"
    :items="items"
    class="mt-1"
    :disabled='disabled'
    :class="{grayTime: disabled}"
  >
    <template #input-icon>
      <v-icon size="25" color="primary">mdi-calendar-range</v-icon>
    </template>
  </vue-date-picker>
</template>

<style lang="scss">
.dp__main {
  width: 100%;
  background-color: #f6f6f6;
  &.grayTime{
    filter: opacity(40%);
  }
}
.dp__input_icon {
  left: 12px;
}

.dp__clear_icon {
  display: none;
}
.dp__input {
  height: 56px;
  border: none;
  outline: none;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
  background: transparent;
  border-radius: 8px;
  color: #6a6a6a;
}
.dp__input_icon_pad {
  padding-inline-start: 50px;
}
.v-locale--is-rtl {
  .dp__input_icon {
    left: unset;
    right: 12px;
  }
}
</style>
