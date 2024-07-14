<script setup>
const props = defineProps([
  "label",
  "placeholder",
  "modelValue",
  "required",
  "isMultiple",
  "items",
  'disabled'
]);
const emit = defineEmits(["update:modelValue"]);

const uploadPhoto = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});
const requiredRule = () => {
  if (!props.required) return [];

  return [(v) => !!v || "required"];
};
</script>

<template>
  <label class="text-h6 font-weight-medium">{{ label }}</label>
  <v-file-input
    accept="image/png, image/jpeg, image/jpg"
    class="mt-1"
    variant="solo-filled"
    prepend-icon=""
    :label="placeholder"
    v-model="uploadPhoto"
    :rules="requiredRule()"
    :multiple="isMultiple"
    :items="items"
    :disabled="disabled"
  >
    <template v-slot:append-inner>
      <v-icon color="primary" icon="mdi mdi-upload"> </v-icon>
    </template>
  </v-file-input>
</template>

<style lang="scss"></style>
