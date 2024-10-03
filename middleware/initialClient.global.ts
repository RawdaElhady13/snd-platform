import { SharedRoutes } from "~/core/manager/RoutesManager";

export default defineNuxtRouteMiddleware(async (to, from) => {



    // skip middleware on server

    if (process.server) return;
    // skip middleware on client side entirely
    // if (process.client) return

    const notificationStore = useNotificationsStore();
    const localePath = useLocalePath();
    console.log(to.path)
    if (to.path == localePath(SharedRoutes.notifications)) return ;
    if (to.path == localePath(SharedRoutes.notificationsOrder)) return ;
    if (to.path == localePath(SharedRoutes.notificationBubble)) return ;
    notificationStore.init();
});