<script setup lang="ts">
const props = defineProps(["label", "modelValue", "required"]);
const emit = defineEmits(["update:modelvalue"]);

const checkValue = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelvalue", value);
  },
});
const requiredRule = () => {
  if (!props.required) return [];

  return [(v: any) => !!v || "required"];
};
</script>
<template>
  <v-row>
    <v-col cols="12" sm="6">
      <v-checkbox
        value="primary"
        :label="props.label"
        :required="props.required"
        :rules="requiredRule()"
        color="primary"
        hide-details
        density="compact"
      ></v-checkbox>
    </v-col>
    <v-col cols="12" sm="6">
      <v-checkbox
        value="primary"
        :label="props.label"
        :required="props.required"
        :rules="requiredRule()"
        color="primary"
        hide-details
        density="compact"
      ></v-checkbox>
    </v-col>
  </v-row>
</template>

<style scoped></style>
