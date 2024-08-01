<script setup>
/*##########[ IMPORTS ]##########*/
import RoutesManager from "~/core/manager/RoutesManager";
import { ref } from "vue";
import { heros, brand } from "~/core/manager/AssetsManager";
import { useAuthStore } from "~/stores/auth";
const notificationsStore = useNotificationsStore();
const { notReadNotificationLength } = storeToRefs(notificationsStore);

/*##########[ DEFINES ]##########*/
const { user, isLoggedIn, logout } = useAuthStore();
const authStore = useAuthStore();

const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);

const dialog = ref(false);
const test = ref(0);

const localePath = useLocalePath();
const router = useRouter();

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

/*#########[METHODS]#########*/
const handleSignOut = () => {
  dialog.value = false;
  logout();
};

const navlinks = {
  1: { link: RoutesManager.home, name: "الرئيسيه" },
  2: { link: RoutesManager.about, name: "من نحن" },
  3: { link: RoutesManager.orders, name: "تتبع طلبك" },
  4: { link: RoutesManager.categories, name: "خدماتنا" },
};

const notifications = {
  1: { link: RoutesManager.notifications, name: "الاشعارات العامه" },
  2: { link: RoutesManager.notificationsOrder, name: "اشعارات الطلبات" },
};

// const serviceLinks = {
//   1: { link: RoutesManager.mainCategories, name: "الخدمات الرئيسيه" },
//   2: { link: RoutesManager.subCategories, name: "الخدمات الفرعيه" },
// };
</script>
<template>
  <v-app-bar scroll-behavior="elevate" class="px-3">
    <v-sheet
      width="150px"
      height="100%"
      class="d-flex align-center ps-0 ps-md-10"
    >
      <NuxtLink :to="localePath(RoutesManager.home)">
        <img src="@/assets/img/logo.png" height="30" alt="" />
      </NuxtLink>
    </v-sheet>

    <div class="nav-wrap d-none d-md-flex ms-16">
      <NuxtLink
        v-for="(item, index) in navlinks"
        :key="index"
        class="link-item px-2"
        :to="localePath(item.link)"
      >
        {{ item.name }}
      </NuxtLink>
    </div>

    <!--====== start brand logo ======-->
    <!-- <NuxtLink :to="localePath(RoutesManager.home)"> </NuxtLink> -->
    <!--====== end brand logo ======-->

    <!--====== start nav menu ======-->
    <!-- <BaseNavMenu class="d-none d-md-flex align-center ga-7 me-16"></BaseNavMenu> -->
    <!--====== end nav menu ======-->

    <template v-slot:append>
      <div class="btn-wrapper d-none d-md-flex">
        <!-- <v-spacer></v-spacer> -->

        <!-- mdi-bell-outline -->
      </div>

      <ClientOnly>
        <v-menu v-if="isLoggedIn">
          <template v-slot:activator="{ props }">
            <!-- <v-btn icon="mdi-dots-vertical" v-bind="props"></v-btn> -->
            <!-- <v-img v-bind="props" width="40" height="40" rounded="xl" :src="authStore.user.avatar_path" class="pointer"></v-img> -->
            <v-avatar
              variant="outlined"
              color="primary"
              v-bind="props"
              class="pointer"
            >
              <v-img
                width="100%"
                height="100%"
                cover
                :lazy-src="brand.avatar"
                :src="authStore.user?.avatar_path"
              ></v-img>
            </v-avatar>
          </template>

          <v-list class="">
            <v-list-item @click="goTo(RoutesManager.profile)">
              <template v-slot:prepend>
                <v-avatar>
                  <v-img
                    width="100%"
                    height="100%"
                    cover
                    :lazy-src="brand.avatar"
                    :src="authStore.user?.avatar_path"
                  ></v-img>
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-bold">{{
                authStore.user.name
              }}</v-list-item-title>
              <v-list-item-subtitle>{{
                authStore.user.email
              }}</v-list-item-subtitle>
            </v-list-item>
            <v-divider class="my-2"></v-divider>

            <v-dialog v-model="dialog" max-width="400" persistent>
              <template v-slot:activator="{ props: activatorProps }">
                <v-list-item class="pointer" v-bind="activatorProps">
                  <v-icon>mdi mdi-logout</v-icon>
                  Sign out
                </v-list-item>
              </template>

              <v-card class="pa-8" rounded="lg">
                <div
                  class="d-flex flex-column align-center justify-center ga-5"
                >
                  <v-icon  size="60" color="error">
                    mdi-logout</v-icon
                  >
                  <h2 class="text-center font-weight-bold mb-3">
                    Are You Sure You Want To Log Out ؟
                  </h2>
                  <div class="d-flex ga-5 justify-center">
                    <v-btn
                    height="45"
                    width="70%"
                    @click="dialog = false"
                    color="error"
                  >
                    Cancle
                  </v-btn>
                    
                    <v-btn
                    height="45"
                    width="70%"
                    @click="handleSignOut()"
                    color="success"
                  >
                    Yes,I'm Sure
                  </v-btn>
                  </div>
                </div>
              </v-card>
              <!-- <v-card title=" Sign out " text="Are You Sure You Want To  Sign out ?">
                <template v-slot:actions>
                  <v-spacer></v-spacer>

                  <v-btn
                    height="45"
                    width="30%"
                    @click="dialog = false"
                    color="error"
                  >
                    Cancle
                  </v-btn>

                  <v-btn
                    height="45"
                    width="30%"
                    @click="handleSignOut()"
                    color="success"
                  >
                    Yes,I'm Sure
                  </v-btn>
                </template>
              </v-card> -->
            </v-dialog>
          </v-list>
        </v-menu>

        <template v-else>
          <div class="ga-2 d-none d-md-flex">
            <v-btn
              color="primary"
              variant="elevated"
              height="35px"
              rounded="lg"
              @click="goTo(RoutesManager.introLogin)"
            >
              سجل واشحن الان
            </v-btn>

            <v-btn
              color="primary"
              variant="outlined"
              rounded="lg"
              height="35px"
              @click="$router.push(`${RoutesManager.introLogin}`)"
            >
              تسجيل الدخول
            </v-btn>
          </div>
        </template>
      </ClientOnly>

      <BaseColorModeToggle class="mx-1" />
      <BaseLocaleDropdown class="mx-1" />

      <ClientOnly>
        <v-menu v-if="isLoggedIn">
          <template v-slot:activator="{ props }">
            <v-btn
              color="primary"
              size="small"
              variant="outlined"
              v-bind="props"
              icon=" mdi mdi-bell"
            >
              <v-badge
                v-if="!!notReadNotificationLength"
                color="success"
                :content="notReadNotificationLength"
              >
                <v-icon>mdi-bell</v-icon>
              </v-badge>
              <v-icon v-else>mdi-bell</v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item
              width="250"
              rounded="lg"
              v-for="item in notifications"
              :key="index"
            >
              <v-list-item-title
                class="cursor-pointer"
                @click="goTo(item.link)"
                >{{ item.name }}</v-list-item-title
              >
            </v-list-item>
          </v-list>
        </v-menu>
      </ClientOnly>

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
        bottom: -30%;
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
