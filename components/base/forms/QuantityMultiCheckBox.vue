<script setup lang="ts">
const props = defineProps([
  "label",
  "items",
  "modelValue",
  "required",
  "placeholder",
  "required",
  "isMultiple",
  "disabled",
  "orderOptionValue",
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

  return [(v: any) => !!v || "required"];
};
const receiveQuantity=(value)=>{
  // // const {name,quantity}=value
  // console.log('received',value)
  // checkValue.value=value
  // console.log(checkValue)
  
  checkValue.value=value

}
</script>
<template>
  <label class="text-h6 font-weight-medium"
    >{{ props.label }}
    <v-icon color="error" size="10" v-if="required">mdi-asterisk</v-icon></label
  >
  <v-select
    v-model="checkValue"
    variant="solo-filled"
    multiple
    :items="items"
    item-title="name"
    item-value="id"
    :placeholder="props.placeholder"
    menu-icon="mdi-chevron-down"
    color="primary"
    :rules="requiredRule()"
    class="mt-1"
    :readonly="disabled"
  >
    <template #item="{ item }">
      <div class="d-flex justify-center align-center mb-5 ">
        <BaseQuantityNumber class="" @handleChange="receiveQuantity" :selectItem="item.title" />
      </div>
    </template>
  </v-select>
  <!-- <div v-for="item in props.items">

    <BaseQuantityNumber :selectItem="item.name" />
  </div> -->
</template>

<style scoped></style>
