<script setup lang="ts">
/*##########[ IMPORTS ]##########*/
import {
  SharedRoutes,
  UserRoutes,
  ProviderRoutes,
} from "~/core/manager/RoutesManager";

import { ref } from "vue";
import { heros, brand } from "~/core/manager/AssetsManager";
import { useAuthStore } from "~/stores/auth";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
const notificationsStore = useNotificationsStore();
const {
  notReadNotificationLength,
  orderNotificationLength,
  publicNotificationLength,
} = storeToRefs(notificationsStore);

/*##########[ DEFINES ]##########*/
const { logout, CHANGE_USER_TYPE, update } = useAuthStore();
const authStore = useAuthStore();
const { user, isLoggedIn, userType, authError } = storeToRefs(authStore);

const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);

const dialog = ref(false);
const loading = ref(false);
const test = ref(0);
const receiveOrders = ref(true);

const localePath = useLocalePath();
const router = useRouter();

const { t } = useI18n();

/*##########[ COMPUTED ]##########*/
const navDrawer = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});
const profilePath = computed(() => {
  return userType.value === "user"
    ? UserRoutes.profile
    : ProviderRoutes.profile;
});

const orderPath = computed(() => {
  return userType.value === "provider"
    ? ProviderRoutes.orders
    : UserRoutes.orders;
});

/*#########[METHODS]#########*/
const handleSignOut = () => {
  if (userType.value === "user") {
    CHANGE_USER_TYPE("provider");
  } else {
    CHANGE_USER_TYPE("user");
  }
  loading.value = true;
  logout();
};

const editReceiveOrders = () => {
  const fd = new FormData();

  if (receiveOrders.value === true) {
    fd.append("recieve_orders", "1");
  }

  if (receiveOrders.value === false) {
    fd.append("recieve_orders", "0");
  }
  if (user.value.shortUser?.phone_number)
    fd.append("phone_number", user.value.shortUser?.phone_number);

  update(fd).then(() => {
    if (authError.value && !authError.value.success) {
      notifyAlert("error", authError.value.error.message);
      return;
    }
    receiveOrders.value = !receiveOrders.value;
  });
};

const receiveOrdersHandling = () => {
    editReceiveOrders();
};

const navlinks = computed(() => {
  return {
    1: { link: SharedRoutes.home, name: t("home") },
    2: { link: SharedRoutes.about, name: t("how_we_are") },
    3: { link: orderPath.value, name: t("track_your_order") },
    4: { link: SharedRoutes.services, name: t("our_services") },
  };
});

const notifications = computed(() => {
  return {
    1: { link: SharedRoutes.notifications, name: t("general_notifications") },
    2: {
      link: SharedRoutes.notificationsOrder,
      name: t("orders_notification"),
    },
  };
});
const completeDataHandler = () => {
  router.push({
    path: localePath(profilePath.value),
    query: { type: "edit" },
  });
};
</script>
<template>
  <!-- <v-app-bar scroll-behavior="elevate" class="app-navbar px-3"> -->
  <v-app-bar scroll-behavior="fully-hide elevate" class="app-navbar px-3">
    <v-sheet
      width="150px"
      height="100%"
      class="d-flex align-center ps-0 ps-md-10"
      color="transparent"
    >
      <NuxtLink :to="localePath(SharedRoutes.home)">
        <img
          src="@/assets/img/logo-light.png"
          height="30"
          alt=""
          v-if="$vuetify.theme.name === 'dark'"
        />
        <img src="@/assets/img/logo-dark.png" height="30" alt="" v-else />
      </NuxtLink>
    </v-sheet>

    <div class="nav-wrap d-none d-md-flex ms-5 ms-xl-16">
      <NuxtLink
        v-for="(item, index) in navlinks"
        :key="index"
        class="link-item px-2 font-size-medium"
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
      <div class="d-flex align-center ga-1 ms-2 pe-0 pe-md-10">
        <v-btn
          @click="completeDataHandler"
          v-if="user.shortUser && !user.shortUser.complete_data"
          prepend-icon="mdi-shield-check"
          size="small"
          rounded="pill"
          variant="tonal"
          color="error"
          class="font-size-small font-weight-bold me-3"
          >{{ $t("complete_data") }}</v-btn
        >
        <!-- <ClientOnly> -->

        <v-menu v-if="isLoggedIn">
          <template v-slot:activator="{ props }">
            <!-- <v-btn icon="mdi-dots-vertical" v-bind="props"></v-btn> -->
            <!-- <v-img v-bind="props" width="40" height="40" rounded="xl" :src="user.shortUser.avatar_path" class="pointer"></v-img> -->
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
                :src="user.shortUser?.avatar_path"
              ></v-img>
            </v-avatar>
          </template>

          <v-list class="rounded-xl border-menue">
            <v-list-item @click="goTo(profilePath)">
              <template v-slot:prepend>
                <v-avatar>
                  <v-img
                    width="100%"
                    height="100%"
                    cover
                    :lazy-src="brand.avatar"
                    :src="user.shortUser?.avatar_path"
                  ></v-img>
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-bold mb-1">{{
                user.shortUser?.name
              }}</v-list-item-title>
              <v-list-item-subtitle>{{
                user.shortUser?.email
              }}</v-list-item-subtitle>
            </v-list-item>
            <v-divider class="my-2 text-primary" thickness="2"></v-divider>
            <v-list-item v-if="userType === 'provider'">
              <template v-slot:prepend>
                <v-icon
                  color="primary"
                  size="42"
                  class="pr-4"
                  v-if="receiveOrders"
                  @click="receiveOrdersHandling"
                  >mdi-toggle-switch</v-icon
                >
                <v-icon
                  size="42"
                  class="pr-4"
                  v-if="!receiveOrders"
                  @click="receiveOrdersHandling"
                  >mdi-toggle-switch-off</v-icon
                >
              </template>
              <v-list-item-title class="font-weight-bold pointer">
                استقبال الطلبات
              </v-list-item-title>
            </v-list-item>
            <v-divider class="my-2 text-primary" thickness="2" v-if="userType === 'provider'"></v-divider>
            <v-list-item>
              <template v-slot:prepend>
                <v-icon color="primary" size="38" class="pr-4"
                  >mdi-swap-horizontal</v-icon
                >
              </template>
              <v-list-item-title
                class="font-weight-bold pointer"
                @click="handleSignOut"
                v-if="userType === 'provider'"
              >
                الدخول كمستخدم
              </v-list-item-title>

              <v-list-item-title
                class="font-weight-bold pointer"
                @click="handleSignOut"
                v-if="userType === 'user'"
              >
                الدخول كمزود خدمه
              </v-list-item-title>
            </v-list-item>
            <v-divider class="my-2 text-primary" thickness="2"></v-divider>
            <BaseConfirmActionDialog
              @confirm="handleSignOut"
              :loading="loading"
              v-model="dialog"
            >
              <template v-slot="activatorProps">
                <v-list-item
                  class="pointer font-weight-bold"
                  v-bind="activatorProps"
                  base-color="error"
                >
                  <v-icon class="px-7" size="30">mdi mdi-logout</v-icon>
                  {{ $t("sign_out") }}
                </v-list-item>
              </template>
            </BaseConfirmActionDialog>
          </v-list>
        </v-menu>

        <template v-else>
          <div class="ga-2 d-flex">
            <!-- <BaseGradientBtn color="primary" variant="elevated" height="35px" rounded="lg"
            class="font-size-small font-weigh-medium text-white" @click="goTo(RoutesManager.introLogin)">
            سجل واشحن الان
          </BaseGradientBtn> -->
            <BaseGradientBtn
              color="primary"
              variant="elevated"
              height="35px"
              rounded="lg"
              class="font-size-small font-weigh-medium text-white"
              @click="goTo(profilePath)"
            >
              {{ $t("login_in") }}
            </BaseGradientBtn>

            <!-- <v-btn color="primary" variant="outlined" rounded="lg" height="35px"
        class="font-size-small font-weigh-medium" @click="$router.push(`${RoutesManager.introLogin}`)">
        تسجيل الدخول
      </v-btn> -->
          </div>
        </template>
        <v-btn icon>
          <v-img
            @click="goTo(SharedRoutes.notificationBubble)"
            width="35"
            height="35"
            src="~/assets/img/bubble-gift.png"
          ></v-img>
        </v-btn>

        <BaseColorModeToggle />
        <BaseLocaleDropdown />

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
                dir="ltr"
                v-if="!!notReadNotificationLength"
                color="success"
              >
                <template v-slot:badge>
                  <span class="font-size-xx-small font-weight-bold">{{
                    notReadNotificationLength
                  }}</span>
                </template>
                <v-icon>mdi-bell</v-icon>
              </v-badge>
              <v-icon v-else>mdi-bell</v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item
              color="primary"
              width="250"
              :to="localePath(SharedRoutes.notifications)"
            >
              <v-list-item-title class="cursor-pointer">
                {{ $t("general_notifications") }}</v-list-item-title
              >
              <template v-if="!!publicNotificationLength" v-slot:append>
                <v-avatar
                  size="20"
                  color="success"
                  class="font-size-x-small font-weight-bold"
                >
                  {{ publicNotificationLength }}
                </v-avatar>
              </template>
            </v-list-item>
            <v-list-item
              color="primary"
              width="250"
              :to="localePath(SharedRoutes.notificationsOrder)"
            >
              <v-list-item-title class="cursor-pointer">{{
                $t("orders_notification")
              }}</v-list-item-title>
              <template v-if="!!orderNotificationLength" v-slot:append>
                <v-avatar
                  size="20"
                  color="success"
                  class="font-size-x-small font-weight-bold"
                >
                  {{ orderNotificationLength }}
                </v-avatar>
              </template>
            </v-list-item>
          </v-list>
        </v-menu>

        <!-- <v-btn @click="navDrawer = !navDrawer" color="primary" rounded="circlur" class="d-md-none"
          icon="mdi-menu"></v-btn> -->
      </div>
    </template>
  </v-app-bar>
</template>

<style lang="scss" scoped>
.app-navbar {
  border-bottom: 1px solid rgb(var(--v-theme-primary));
}

.border-menue {
  border: 1px solid rgb(var(--v-theme-primary));
  width: 260px;
}

.nav-wrap {
  display: flex;
  gap: 1.5rem;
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
