import { defineStore } from "pinia";
// import { useSharedStore } from "./sharedStore";
// import type { AuthResponse, User } from "~/interfaces/auth/auth.interface";
// import type { ResponseError } from "~/interfaces/response/response.interface";
// import { useNotification } from "@kyvg/vue3-notification";
// import ENC from "~/core/helpers/ENC";

export const useAuthStore = defineStore("auth", () => {
    // /*##########[ DEFINES ]##########*/
    const userType = ref('user')
    // // const { notificationsChannel } = usePusher();
    // const { notify } = useNotification();
    // const config = useRuntimeConfig();
    // const sharedStore = useSharedStore();

    // /*##########[ STATE ]##########*/
    // const user = ref<User | null>(null);
    // const isLoggedIn = ref<boolean>(false);
    // const token = ref<string>("");
    // const authError = ref<ResponseError>()

    // /*##########[ COMPUTED ]##########*/


    // /*##########[ MUTATIONS ]##########*/
    // const SET_TOKEN = (t: string) => {
    //     window.localStorage.removeItem("token");
    //     window.localStorage.setItem("token", t);
    //     token.value = t;
    // };
    // const DISTROY_TOKEN = () => {
    //     window.localStorage.removeItem("token");
    //     token.value = "";
    // };
    // const SET_AUTH = (response: AuthResponse) => {
    //     user.value = response.data;
    //     isLoggedIn.value = response.ok;

    //     window.localStorage.setItem("user", JSON.stringify(response.data));
    //     window.localStorage.setItem("isLoggedIn", response.ok.toString());
    // };
    // const DISTROY_AUTH = () => {
    //     user.value = null;
    //     isLoggedIn.value = false;
    //     authError.value = undefined;

    //     DISTROY_TOKEN();
    //     window.localStorage.removeItem("user");
    //     window.localStorage.removeItem("isLoggedIn");
    // }
    // const SET_ERROR = (error: any) => {

    //     try {

    //         let responseError: ResponseError;

    //         if (error.data) {

    //             const data = ENC._encDec(error.data);


    //             if (data.message) {

    //                 responseError = {
    //                     error: {
    //                         message: data.message,
    //                         ok: error.response.ok,
    //                         status_code: error.response.status
    //                     }
    //                 }

    //                 authError.value = responseError;
    //             } else {

    //                 responseError = data;
    //                 authError.value = responseError;
    //             }

    //         }

    //     } catch (error) {

    //     }
    // }
    // /*##########[ ACTIONS ]##########*/
    // const enter = () => {

    //     try {

    //         authError.value = undefined;
    //         const storedToken = window.localStorage.getItem("token");
    //         const storedUser = window.localStorage.getItem("user");
    //         const storedIsLoggedIn = window.localStorage.getItem("isLoggedIn");

    //         if (!!storedToken && !!storedUser && !!storedIsLoggedIn) {
    //             token.value = storedToken;
    //             user.value = JSON.parse(storedUser);
    //             isLoggedIn.value = storedIsLoggedIn ? true : false;
    //         }
    //     } catch (error) {
    //         DISTROY_AUTH();
    //     }
    // };
    // const profile = async () => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .enterEvent()
    //         .then((response) => {

    //             const data: AuthResponse = ENC._encDec(response);

    //             SET_AUTH(data);
    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {

    //         });
    // };
    // const login = async (formData: FormData) => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .loginEvent(formData)
    //         .then((response) => {

    //             const data: AuthResponse = ENC._encDec(response);

    //             SET_AUTH(data);
    //             SET_TOKEN(data.meta.token);
    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {

    //         });
    // };
    // const resetPassword = async (formData: FormData) => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .resetPasswordEvent(formData)
    //         .then((response) => {
    //             DISTROY_AUTH();
    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {

    //         });
    // };
    // const register = async (formData: FormData) => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .registerEvent(formData)
    //         .then((response) => {

    //             const data: AuthResponse = ENC._encDec(response);

    //             // SET_AUTH(response);
    //             isLoggedIn.value = data.ok;

    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {

    //         });
    // };
    // const logout = async () => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .logoutEvent()
    //         .then((response) => {
    //             // DISTROY_TOKEN();
    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {
    //             DISTROY_AUTH();
    //             window.location.reload();
    //         });
    // };
    // const update = async (formData: FormData) => {
    //     authError.value = undefined;
    //     await useAppFetch<string>()
    //         .updateEvent(formData)
    //         .then((response) => {

    //             const data: AuthResponse = ENC._encDec(response);

    //             SET_AUTH(data);
    //             // SET_TOKEN(response.meta.token);
    //         })
    //         .catch((error) => {
    //             SET_ERROR(error);
    //         })
    //         .finally(() => {

    //         });
    // };


    // // const updateProfile = async (formData: User) => {
    // //     // sharedStore.LOADING_START('me');
    // //     await useAppFetch<AuthSchema>()
    // //         .updateProfileEvent(formData)
    // //         .then((response) => {
    // //             user.value = response.data as User;

    // //             notify({
    // //                 type: "success",
    // //                 title: "Update Profile",
    // //                 text: response.meta.message,
    // //             });
    // //         })
    // //         .catch((error) => {
    // //             sharedStore.ErrorHandler("Update Profile Error ", error);
    // //         })
    // //         .finally(() => {
    // //             // sharedStore.LOADING_STOP('me');
    // //         });
    // // };


    return {
        userType,
        // user,
        // isLoggedIn,
        // token,
        // authError,
        // DISTROY_AUTH,
        // enter,
        // profile,
        // login,
        // register,
        // logout,
        // update,
        // resetPassword,
        // // updateProfile,
    };
});