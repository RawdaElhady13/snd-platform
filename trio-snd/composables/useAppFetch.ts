
export const useAppFetch = <T>() => {
    let token: string = "";

    if (!process.server) {
        const paramToken = new URLSearchParams(window.location.search).get("token") || null;
        const storedToken = window.localStorage.getItem("token") || null;

        token = paramToken || storedToken || "";
    }

    const config = useRuntimeConfig();
    const BASE_URL = config.public.apiBaseURL;


    const headers: HeadersInit = {
        Accept: "application/json",
        // 'Content-Type': 'application/json',
        // 'Content-Type': "multipart/form-data",
        Authorization: `Bearer ${token || ""}`,
    };

    const apiCall = {
        get: (path: string, body: undefined | FormData = undefined) =>
            $fetch<T>(BASE_URL + path, {
                method: "GET",
                body: body,
                headers,
            }),
        post: (path: string, body: undefined | FormData = undefined) =>
            $fetch<T>(BASE_URL + path, {
                method: "POST",
                body: body,
                headers,
            }),
        delete: (path: string, body: undefined | FormData = undefined) =>
            $fetch<T>(BASE_URL + path, {
                method: "DELETE",
                body: body,
                headers,
            }),
    };

    return {
        // auth
        enterEvent: () => apiCall.post(`/enter/profile`),
        logoutEvent: () => apiCall.post(`/enter/logout`),
        enterLogoutEvent: () => apiCall.post(`/enter/logout`),
        registerEvent: (formData: FormData) => apiCall.post(`/enter`, formData),
        resetPasswordEvent: (formData: FormData) => apiCall.post(`/enter/reset`, formData),
        updateEvent: (formData: FormData) => apiCall.post(`/enter/profile/update`, formData),
        loginEvent: (formData: FormData) => apiCall.post(`/enter`, formData),

    };
};