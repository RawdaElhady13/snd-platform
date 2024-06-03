<script setup>
/*##########[ IMPORTS ]##########*/
import RoutesManager from "~/core/manager/RoutesManager";

/*##########[ DEFINES ]##########*/
const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);
const localePath = useLocalePath();

/*##########[ COMPUTED ]##########*/
const navDrawer = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});
</script>

<template>
  <v-navigation-drawer temporary v-model="navDrawer" location="end">
    <v-sheet height="90px" class="d-flex align-center">
      <v-btn
        @click="navDrawer = !navDrawer"
        rounded="circlur"
        icon="mdi-close"
      ></v-btn>
    </v-sheet>
    <v-sheet
      width="300px"
      height="500px"
      class="d-flex flex-column align-center justify-center ga-7 pb-16"
    >
      <div class="nav-wrap">
        <NuxtLink class="link-item" :to="localePath(RoutesManager.home)"
          >الرئيسيه</NuxtLink
        >
        <NuxtLink class="link-item" :to="localePath(RoutesManager.about)"
          >من نحن</NuxtLink
        >
        <NuxtLink class="link-item" :to="localePath(RoutesManager.contact)"
          >تتبع طلبك</NuxtLink
        >
      </div>

      <v-btn class="bg-primary" width="140px" height="35px"> سجل واشحن الان </v-btn>

      <v-btn color="primary" variant="outlined" rounded="lg" width="140px" height="35px">
        تسجيل الدخول
      </v-btn>
    </v-sheet>
  </v-navigation-drawer>
</template>


<style lang="scss" scoped>
.nav-wrap {
  display: flex;
  flex-direction: column;
  gap: 30px;
  align-items: center;
  justify-content: center;
padding-bottom: 100px;
  .link-item {
    text-decoration: none;
    color: rgb(var(--v-theme-brand-text-color-default));
    font-size: 20px;
    font-weight: 550;
  }
}
</style>