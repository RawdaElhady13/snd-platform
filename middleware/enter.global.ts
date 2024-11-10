
export default defineNuxtRouteMiddleware(async (to, from) => {

    if (process.server) return;

    const authStore = useAuthStore();
    
    authStore.enter();
});