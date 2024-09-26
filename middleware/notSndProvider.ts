export default defineNuxtRouteMiddleware(async (to, from) => {
    type UserType = "user" | "provider";
    const userTypeCookie = useCookie<UserType | null>("userTypeCookie");
    const authStore = useAuthStore()
    const { user } = storeToRefs(authStore)

    // if (process.server) return


    if (userTypeCookie.value == "provider" && user.value.shortUser) {

        return createError({
            statusCode: 404,
            statusMessage: "Page Not Found",
        });
    }
});
