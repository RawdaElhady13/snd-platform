export default defineNuxtRouteMiddleware(async (to, from) => {
    const sharedStore = useSharedStore();
    const { fetchWhatsapPhone } = useSharedStore();
    if (process.server) return;

    const authStore = useAuthStore();
    authStore.enter();
    fetchWhatsapPhone();
});
