import { SharedRoutes } from "~/core/manager/RoutesManager";
import { useAuthStore } from "~/stores/auth"

export default defineNuxtRouteMiddleware(async (to, from) => {


    if (process.server) return;

    const authStore = useAuthStore();
    const localPath = useLocalePath()

    type UserType = 'user' | 'provider';
    const { userType } = storeToRefs(authStore);
    const userTypeCookie = useCookie<UserType | null>('userTypeCookie')

    if (userTypeCookie.value) {
        userType.value = userTypeCookie.value;
    }

    await authStore.profile();

    if (authStore.authError && !authStore.authError.success) {
        return navigateTo(localPath(SharedRoutes.login));
        // replaceTo(SharedRoutes.login)

    }

})