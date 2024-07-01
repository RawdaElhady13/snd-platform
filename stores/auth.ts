import { defineStore } from "pinia";
import { useSharedStore } from "~/stores/shared";
import type { AuthResponse, User } from "~/interfaces/auth/auth.interface";
import type { ResponseError } from "~/interfaces/response/response.interface";


export const useAuthStore = defineStore("auth", () => {
    // /*##########[ DEFINES ]##########*/
    const userType = ref('user')
    const sharedStore = useSharedStore();

    // /*##########[ STATE ]##########*/
    const user = ref<User | null>(null);
    const isLoggedIn = ref<boolean>(false);
    const token = ref<string>("");
    const authError = ref<ResponseError>();
    const resetPasswordSuccessMessage = ref('')


    // /*##########[ COMPUTED ]##########*/


    // /*##########[ MUTATIONS ]##########*/
    const SET_ERROR = (error: any) => {


        try {

            if (error.data) {

                const data = error.data as ResponseError;

                authError.value = data

                console.log(authError.value)

            }

        } catch (error) {

        }
    }
    const SET_TOKEN = (t: string) => {
        window.localStorage.removeItem("token");
        window.localStorage.setItem("token", t);
        token.value = t;
    };
    const DISTROY_TOKEN = () => {
        window.localStorage.removeItem("token");
        token.value = "";
    };
    const SET_AUTH = (response: AuthResponse) => {
        user.value = response.data;
        isLoggedIn.value = response.success;

        window.localStorage.setItem("user", JSON.stringify(response.data));
        window.localStorage.setItem("isLoggedIn", response.success.toString());
    };
    const DISTROY_AUTH = () => {
        user.value = null;
        isLoggedIn.value = false;
        authError.value = undefined;

        DISTROY_TOKEN();
        window.localStorage.removeItem("user");
        window.localStorage.removeItem("isLoggedIn");
    }



    const enter = () => {

        try {

            authError.value = undefined;
            const storedToken = window.localStorage.getItem("token");
            const storedUser = window.localStorage.getItem("user");
            const storedIsLoggedIn = window.localStorage.getItem("isLoggedIn");
            if (!!storedToken && !!storedUser && !!storedIsLoggedIn) {
                token.value = storedToken;
                user.value = JSON.parse(storedUser);
                isLoggedIn.value = storedIsLoggedIn ? true : false;
            }
        } catch (error) {
            DISTROY_AUTH();
        }
    };
    const profile = async () => {
        authError.value = undefined;
        await useAppFetch<AuthResponse>()
            .meEvent()
            .then((response) => {
                SET_AUTH(response);
            })
            .catch((error) => {
                DISTROY_AUTH();
                SET_ERROR(error);
            })
            .finally(() => {

            });
    };
    const login = async (formData: FormData) => {
        authError.value = undefined;
        await useAppFetch<AuthResponse>()
            .loginEvent(formData)
            .then((response) => {

                SET_AUTH(response);
                SET_TOKEN(response.meta.token);
            })
            .catch((error) => {
                DISTROY_AUTH();
                SET_ERROR(error);
            })
            .finally(() => {

            });
    };
    const loginWithSocial = async (formData: FormData) => {
        authError.value = undefined;
        await useAppFetch<AuthResponse>()
            .loginWithSocialEvent(formData)
            .then((response) => {

                SET_AUTH(response);
                SET_TOKEN(response.meta.token);
            })
            .catch((error) => {
                SET_ERROR(error);
                DISTROY_AUTH();
            })
            .finally(() => {

            });
    };
    const resetPassword = async (formData: FormData) => {
        authError.value = undefined;
        await useAppFetch<AuthResponse>()
            .resetPasswordEvent(formData)
            .then((response) => {

                resetPasswordSuccessMessage.value = response.meta.message;
            })
            .catch((error) => {
                SET_ERROR(error);
            })
            .finally(() => {
                

            });
    };
    const register = async (formData: FormData) => {
        authError.value = undefined;
        await useAppFetch<AuthResponse>()
            .registerEvent(formData)
            .then((response) => {

                SET_AUTH(response);
                SET_TOKEN(response.meta.token);
            })
            .catch((error) => {
                DISTROY_AUTH();
                SET_ERROR(error);
            })
            .finally(() => {

            });
    };
    const logout = async () => {
        authError.value = undefined;
        await useAppFetch<string>()
            .logoutEvent()
            .then((response) => {
                // DISTROY_TOKEN();
            })
            .catch((error) => {
                SET_ERROR(error);
            })
            .finally(() => {
                DISTROY_AUTH();
                window.location.reload();
            });
    };
    const update = async (formData: FormData) => {
        // authError.value = undefined;
        // await useAppFetch<string>()
        //     .updateEvent(formData)
        //     .then((response) => {

        //         const data: AuthResponse = ENC._encDec(response);

        //         SET_AUTH(data);
        //         // SET_TOKEN(response.meta.token);
        //     })
        //     .catch((error) => {
        //         SET_ERROR(error);
        //     })
        //     .finally(() => {

        //     });
    };



    return {
        userType,
        user,
        isLoggedIn,
        token,
        authError,
        resetPasswordSuccessMessage,
        DISTROY_AUTH,
        SET_AUTH,
        enter,
        profile,
        login,
        loginWithSocial,
        register,
        logout,
        // update,
        resetPassword,
        // // updateProfile,
    };
});