import { useAuthStore } from "~/stores/auth";


export default defineNuxtRouteMiddleware(async (to, from) => {



    // skip middleware on server

    if (process.server) return;
    // skip middleware on client side entirely
    // if (process.client) return

    const authStore = useAuthStore();
    const notificationStore = useNotificationsStore();

    authStore.enter();
    notificationStore.init();

});