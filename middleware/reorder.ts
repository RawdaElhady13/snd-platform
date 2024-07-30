import RoutesManager from "~/core/manager/RoutesManager";
import { useAuthStore } from "~/stores/auth";


export default defineNuxtRouteMiddleware(async (to, from) => {



    // skip middleware on server

    if (process.server) return;
    // skip middleware on client side entirely
    // if (process.client) return
    const localePath = useLocalePath();
    const makeOrderStore=useMakeOrderStore();
    const {latestSubmitOrder}=storeToRefs(makeOrderStore)
    if(latestSubmitOrder.value?.status!='saved') return navigateTo(localePath(RoutesManager.orders));

});