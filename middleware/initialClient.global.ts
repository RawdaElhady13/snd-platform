import { SharedRoutes, UserRoutes } from "~/core/manager/RoutesManager";

export default defineNuxtRouteMiddleware(async (to, from) => {



    // skip middleware on server

    if (process.server) return;
    // skip middleware on client side entirely
    // if (process.client) return
    const sharedStore = useSharedStore();

    const { askForNotificationDialog } = storeToRefs(sharedStore);
    const notificationStore = useNotificationsStore();
    const localePath = useLocalePath();

    if (to.path == localePath(SharedRoutes.login) || to.path == localePath(SharedRoutes.register) || to.path == localePath(UserRoutes.createOrder) || to.path == localePath(UserRoutes.orderDirectRequestProviders)) {

        showAskForNotificationPermissionAfterCheck();
    }

    
    console.log(to.path)
    if (to.path == localePath(SharedRoutes.notifications)) return;
    if (to.path == localePath(SharedRoutes.notificationsOrder)) return;
    if (to.path == localePath(SharedRoutes.notificationBubble)) return;
    notificationStore.init();
});