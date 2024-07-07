<script setup lang="ts">
const props = defineProps(["label", "placeholder", "modelValue", 'required']);
const emit = defineEmits(["update:modelValue"]);
const textInput = computed({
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
  <label for="input-text" class="text-h6 font-weight-medium">{{
    props.label
  }}</label>
  <v-text-field
    v-model="textInput"
    class="mt-1"
    variant="solo-filled"
    type="number"
    id="input-text"
    :placeholder="props.placeholder"
    :rules="requiredRule()"
  >
  </v-text-field>
</template>

<style lang="scss"></style>
