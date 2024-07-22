<script setup lang="ts">
const props = defineProps([
  "label",
  "items",
  "modelValue",
  "required",
  "placeholder",
  'required',
  'isMultiple',
  'disabled',
  'orderOptionValue'
]);
const emit = defineEmits(["update:modelValue"]);

const checkValue = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});
const requiredRule = () => {

if (!props.required) return [];


return [(v: any) => !!v || 'required']

}
</script>
<template>
  <label  class="text-h6 font-weight-medium">{{
    props.label
  }}</label>
  <v-combobox
    v-model="checkValue"
    :items="items"
    variant="solo-filled"
    item-title="name"
    item-value="id"
    :placeholder="props.placeholder"
     menu-icon="mdi-chevron-down"
     color=primary
     :rules="requiredRule()"
     multiple
      class="mt-1"
      :readonly="disabled"
  ></v-combobox>
</template>

<style scoped></style>
