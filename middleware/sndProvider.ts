export default defineNuxtRouteMiddleware(async (to, from) => {
  type UserType = "user" | "provider";
  const userTypeCookie = useCookie<UserType | null>("userTypeCookie");

  // if (userTypeCookie.value && userTypeCookie.value !== "provider") {
  //   return createError({
  //     statusCode: 404,
  //     statusMessage: "Page Not Found",
  //   });
  // }
});
