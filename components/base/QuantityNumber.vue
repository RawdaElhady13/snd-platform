<script setup>
import vuetify from "~/plugins/vuetify";
const props = defineProps(["selectItem"]);
const emits = defineEmits(["handleChange"]);
const quantity = ref(1);

const increment = () => {
  quantity.value++;
  emits("handleChange", props.selectItem +quantity.value);
};
const decrement = () => {
  if (quantity.value <= 1) return;
  quantity.value--;
  emits("handleChange",props.selectItem +quantity.value);
};
</script>



<template>
  <div class="wrap rounded-lg">
    <div class="plus-border" @click="increment">
      <v-icon color="primary" size="20">mdi-plus</v-icon>
    </div>
    <span>{{ props.selectItem }}{{ quantity }}</span>
    <div class="minus-border" @click="decrement">
      <v-icon color="primary" size="20">mdi-minus</v-icon>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.wrap {
  width: 200px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 2px solid rgb(var(--v-theme-primary));
  .plus-border {
    height: 100%;
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid rgba(196, 195, 195, 0.4);
    cursor: pointer;
  }
  .minus-border {
    height: 100%;
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-left: 1px solid rgba(196, 195, 195, 0.4);
    cursor: pointer;
  }
}
</style>
