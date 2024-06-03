<script setup>
/*##########[ IMPORTS ]##########*/
import RoutesManager from "~/core/manager/RoutesManager";
import { ref } from "vue";
/*##########[ DEFINES ]##########*/

const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);
const localePath = useLocalePath();
const authStore = useAuthStore();
const serviceMenu = ref(["الخدمات الفرعيه", "الخدمات الرئيسيه"]);

/*##########[ COMPUTED ]##########*/
const navDrawer = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});

const navlinks = {
  1: { link: RoutesManager.home, name: "الرئيسيه" },
  2: { link: RoutesManager.about, name: "من نحن" },
  3: { link: RoutesManager.contact, name: "تتبع طلبك" },
};

const serviceLinks = {
  1: { link: RoutesManager.mainCategories, name: "الخدمات الرئيسيه" },
  2: { link: RoutesManager.subCategories, name: "الخدمات الفرعيه" },
};
</script>
<template>
  <v-app-bar
    scroll-behavior="elevate fade-image inverted"
    class="ps-3"
    elevation="0"
  >
    <v-sheet width="150px" height="100%" class="d-flex align-center ps-10 me-16">
       <NuxtLink :to="localePath(RoutesManager.home)">  
      <img src="@/assets/img/logo.png" height="30" alt="" />
      </NuxtLink>
    </v-sheet>
    

    <div class="nav-wrap d-none d-md-flex ">
      <NuxtLink
        v-for="(item, index) in navlinks" :key="index"
        class="link-item px-2"
        :to="localePath(item.link)"
      >
        {{ item.name }}
      </NuxtLink>

      <v-menu open-on-hover >
        <template v-slot:activator="{ props }">
          <span :ripple="false" class="link-item " v-bind="props"> خدماتنا </span>
        </template>

        <v-list rounded="lg" elevation="0" class="pb-7 pa-3">
          <v-list-item
           
            class="service-wrap rounded"
            v-for="(item, index) in serviceLinks"
            :key="index"
            :to="localePath(item.link)"
          >
              {{item.name}}
          </v-list-item>
        </v-list>
      </v-menu>
    </div>

  

    <!--====== start brand logo ======-->
    <!-- <NuxtLink :to="localePath(RoutesManager.home)"> </NuxtLink> -->
    <!--====== end brand logo ======-->

    <!--====== start nav menu ======-->
    <!-- <BaseNavMenu class="d-none d-md-flex align-center ga-7 me-16"></BaseNavMenu> -->
    <!--====== end nav menu ======-->

    <template v-slot:append>
      <div class="btn-wrapper  d-none d-md-flex">
        <v-btn color="primary" variant="elevated" width="140px" height="35px" rounded="lg"> سجل واشحن الان </v-btn>

        <v-btn color="primary" variant="outlined" rounded="lg" width="140px" height="35px">
          تسجيل الدخول
        </v-btn>
      </div>

      <BaseColorModeToggle class="mx-3" />

      <v-btn
        @click="navDrawer = !navDrawer"
        rounded="circlur"
        class="d-md-none"
        icon="mdi-menu"
      ></v-btn>
    </template>
  </v-app-bar>
</template>



<style lang="scss" scoped>
.nav-wrap {
  display: flex;
  gap: 3rem;
  align-items: center;

  .service-btn {
    font-size: 13px !important;
    font-weight: 550 !important;
  }
  .link-item {
    text-decoration: none;
    color: rgb(var(--v-theme-brand-text-color-default));
    font-size: 13px;
    font-weight: 550;
    position: relative;
    cursor: pointer;

    &.router-link-exact-active,
    &:hover {
      color: rgb(var(--v-theme-primary));

      &::before {
        content: "";
        width: 100%;
        height: 2px;
        position: absolute;
        bottom: 0%;
        left: 50%;
        transform: translateX(-50%);
        background-color: rgb(var(--v-theme-primary));
      }
    }
  }
 
}

.service-wrap {
  width: 200px;
 text-align: end;
 
  .link-item {
    text-decoration: none;
    color: rgb(var(--v-theme-brand-text-color-default));
  }
}
.btn-wrapper {
  display: flex;
  gap: 25px;
  align-items: center;

}
</style>