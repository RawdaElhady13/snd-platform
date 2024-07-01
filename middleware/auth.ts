import RoutesManager from "~/core/manager/RoutesManager";
import { useAuthStore } from "~/stores/auth"

export default defineNuxtRouteMiddleware( async (from, to) => {

    
    
    if (process.server) return
    
    
    const authStore = useAuthStore();
    const localePath = useLocalePath();


    console.log('before')
    await authStore.profile();

    console.log('in')
    console.log('in', authStore.authError)

    if (authStore.authError && !authStore.authError.success) {
        return navigateTo(localePath(RoutesManager.login));

    }
})