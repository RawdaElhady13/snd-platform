import { defineStore } from "pinia";
import { useSharedStore } from "~/stores/shared";
// import type { AuthResponse, User } from "~/interfaces/auth/auth.interface";
import type {
  SNDUser,
  SNDProvider,
  UserType,
  UserSchema,
} from "~/interfaces/auth/auth.interface";
import type {
  ResponseError,
  AuthResponse,
} from "~/interfaces/response/response.interface";

export const useAuthStore = defineStore("auth", () => {
  // /*##########[ DEFINES ]##########*/

  const userType = ref<UserType>("user");
  const isLoggedInCookie = useCookie<boolean>("isLoggedInCookie");
  const tokenCookie = useCookie<string | null>("tokenCookie");
  const userCookie = useCookie<UserSchema | null>("userCookie");
  const userTypeCookie = useCookie<UserType | null>("userTypeCookie");
  // /*##########[ STATE ]##########*/
  type CustomUser = {
    shortUser: UserSchema | null,
    sndProvider: SNDProvider | null,
    sndUser: SNDUser | null,
  }
  const user = ref<CustomUser>({
    shortUser: null,
    sndProvider: null,
    sndUser: null,
  });
  const isLoggedIn = ref<boolean>(false);
  const token = ref<string>("");
  const authError = ref<ResponseError>();
  const resetPasswordSuccessMessage = ref("");
  const isPasswordChange = ref(false);

  // /*##########[ COMPUTED ]##########*/
  
  // /*##########[ MUTATIONS ]##########*/
  const SET_ERROR = (error: any) => {
    try {
      if (error.data) {
        const data = error.data as ResponseError;

        authError.value = data;

        console.log(authError.value);
      }
    } catch (error) {}
  };
  const SET_TOKEN = (t: string) => {
    token.value = t;
    // SET COOKIE
    tokenCookie.value = t;
  };
  const DISTROY_TOKEN = () => {
    tokenCookie.value = null;
    token.value = "";
  };
  const SET_AUTH = (response: AuthResponse<SNDUser | SNDProvider>) => {
    user.value.shortUser = {
      avatar_path: response.data.avatar_path,
      complete_data: response.data.complete_data,
      country_code: response.data.country_code,
      email: response.data.email,
      id: response.data.id,
      is_active: response.data.is_active,
      name: response.data.name,
      phone_number: response.data.phone_number,
      has_city: false
    };
    if (userType.value === 'provider') {
      
      user.value.sndProvider = response.data as SNDProvider;
      user.value.shortUser.has_city = !!user.value.sndProvider.cities[0]
    }
    if (userType.value === 'user') {
      
      user.value.sndUser = response.data as SNDUser;
      user.value.shortUser.has_city =  !!user.value.sndUser.city
    }
    isLoggedIn.value = response.success;
    // SET COOKIES
    isLoggedInCookie.value = response.success;
    userCookie.value = user.value.shortUser;
  };
  const DISTROY_AUTH = () => {
    user.value.shortUser = null;
    user.value.sndUser = null;
    user.value.sndProvider = null;
    isLoggedIn.value = false;
    authError.value = undefined;

    DISTROY_TOKEN();
    isLoggedInCookie.value = false;
    userCookie.value = null;
  };
  const CHANGE_USER_TYPE = (type: UserType) => {
    userType.value = type;
    userTypeCookie.value = type;
  };

  const enter = () => {
    try {
      authError.value = undefined;

      const storedToken = tokenCookie.value;
      const storedUser = userCookie.value;
      const storedIsLoggedIn = isLoggedInCookie.value;
      const storedUserType = userTypeCookie.value ? userTypeCookie.value : 'user';

      if (!!storedToken && !!storedUser && !!storedIsLoggedIn && !!storedUserType ) {
        token.value = storedToken;
        user.value.shortUser = storedUser;
        isLoggedIn.value = storedIsLoggedIn ? true : false;
        userType.value = storedUserType;
      } else {
        DISTROY_AUTH();
      }
    } catch (error) {
      DISTROY_AUTH();
    }
  };
  const profile = async () => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventMe()
      .then((response) => {
        SET_AUTH(response);
      })
      .catch((error) => {
        DISTROY_AUTH();
        SET_ERROR(error);
      })
      .finally(() => {});
  };
  const login = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventLogin(formData)
      .then((response) => {
        SET_AUTH(response);
        SET_TOKEN(response.meta.token);
      })
      .catch((error) => {
        DISTROY_AUTH();
        SET_ERROR(error);
      })
      .finally(() => {});
  };
  const loginWithSocial = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventLoginWithSocial(formData)
      .then((response) => {
        SET_AUTH(response);
        SET_TOKEN(response.meta.token);
      })
      .catch((error) => {
        SET_ERROR(error);
        // DISTROY_AUTH();
      })
      .finally(() => {});
  };
  const resetPassword = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventResetPassword(formData)
      .then((response) => {
        resetPasswordSuccessMessage.value = response.meta.message;
      })
      .catch((error) => {
        SET_ERROR(error);
      })
      .finally(() => {});
  };
  const register = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventRegister(formData)
      .then((response) => {
        SET_AUTH(response);
        SET_TOKEN(response.meta.token);
      })
      .catch((error) => {
        DISTROY_AUTH();
        SET_ERROR(error);
      })
      .finally(() => {});
  };
  const logout = async () => {
    authError.value = undefined;
    await useAppFetch<string>()
      [userType.value].eventLogout()
      .then((response) => {
        // DISTROY_TOKEN();
      })
      .catch((error) => {
        SET_ERROR(error);
      })
      .finally(() => {
        // window.location.reload();
        DISTROY_AUTH();
        
      });
  };
  const update = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventUpdate(formData)
      .then((response) => {
        SET_AUTH(response);
      })
      .catch((error) => {
        SET_ERROR(error);
      })
      .finally(() => {});
  };
  const completeData = async (formData: FormData) => {
    authError.value = undefined;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventCompleteData(formData)
      .then((response) => {
        SET_AUTH(response);
      })
      .catch((error) => {
        SET_ERROR(error);
      });
  };

  const changePassword = async (formData: FormData) => {
    authError.value = undefined;

    isPasswordChange.value = false;
    await useAppFetch<AuthResponse<SNDUser | SNDProvider>>()
      [userType.value].eventChangePassword(formData)
      .then((response) => {
        isPasswordChange.value = true;

        notifyAlert("success", response.meta.message);
      })
      .catch((error) => {
        SET_ERROR(error);
      })
      .finally(() => {});
  };

  return {
    userType,
    user,
    isLoggedIn,
    token,
    authError,
    resetPasswordSuccessMessage,
    isPasswordChange,
    DISTROY_AUTH,
    SET_AUTH,
    CHANGE_USER_TYPE,
    enter,
    profile,
    login,
    loginWithSocial,
    register,
    logout,
    update,
    changePassword,
    resetPassword,
    completeData,
    // // updateProfile,
  };
});
