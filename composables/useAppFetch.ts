import type { OrderType } from "~/interfaces/shared/shared.interface";

export const useAppFetch = <T>() => {
    let token: string = "";

    const tokenCookie = useCookie('tokenCookie');
    const localeCookie = useCookieLocale()

    token = tokenCookie.value || "";

    const config = useRuntimeConfig();
    const BASE_URL = config.public.apiBaseURL;


    const headers: HeadersInit = {
        Accept: "application/json",
        'Client-Type': 'web',
        'lang': localeCookie.value,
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
        user: {
            // auth
            eventMe: () => apiCall.get(`/auth/me`),
            eventLogin: (formData: FormData) => apiCall.post(`/auth/login`, formData),
            eventLogout: () => apiCall.post(`/auth/logout`),
            eventLoginWithSocial: (formData: FormData) => apiCall.post(`/auth/login_with_social`, formData),
            eventRegister: (formData: FormData) => apiCall.post(`/auth/register`, formData),
            eventResetPassword: (formData: FormData) => apiCall.post(`/auth/forget-password`, formData),
            eventUpdate: (formData: FormData) => apiCall.post(`/auth/update`, formData),
            eventChangePassword: (FormData: FormData) => apiCall.post(`/auth/change-password`, FormData),
            eventCompleteData: (fd: FormData) => apiCall.post(`/auth/complete_data`, fd),
            eventDeleteProfile: (fd: FormData) => apiCall.post(`/auth/delete_account`, fd),
            //make order
            eventMakeOrder: (formData: FormData) => apiCall.post(`/service-orders`, formData),
            eventSaveOrder: (formData: FormData) => apiCall.post(`/service-orders/save`, formData),
            eventRelistOrder: (id: string, formData: FormData) => apiCall.post(`/service-orders/${id}/edit`, formData),
            eventCancelOrder: (id: string) => apiCall.post(`/service-orders/${id}/cancel`),
            eventGetOrders: (status: string, type: OrderType, page: number) => apiCall.get(`/service-orders?status=${status}&type=${type}&page=${page}`),
            eventGetOrder: (id: string) => apiCall.get(`/service-orders/${id}`),




            eventAddCity: (fd: FormData) => apiCall.post(`/cities/add`, fd),
            eventGetCity: () => apiCall.get(`/cities`),
            eventActivateCity: (formData: FormData) => apiCall.post(`/cities/update`, formData),
            eventdDeleteCity: (formdata: FormData) => apiCall.post(`/cities/remove`, formdata),
            eventAddRating: (id: string, formdata: FormData) => apiCall.post(`/service-orders/${id}/rate`, formdata),
            // user 
            eventGetUserOrderBids: (id: string) => apiCall.get(`/service-order-bids?service_order_id=${id}`),
            eventOrderBidsAccept: (id: string) => apiCall.post(`/service-order-bids/${id}/accept`),
            eventOrderBidsReject: (id: string) => apiCall.post(`/service-order-bids/${id}/reject`),
            eventAddComplaints: (formData: FormData) => apiCall.post(`/tickets/store`, formData),
            eventGetUserTickets: () => apiCall.get(`/tickets`),
            eventGetUserTicketItem: (id: string) => apiCall.get(`/tickets/${id}/show`),
            eventDeleteUserTicket: (id: string) => apiCall.delete(`/tickets/${id}/delete`),
            eventAddMessage: (formData: FormData) => apiCall.post(`/tickets/add_message`, formData),
            eventGetOrderOptions: (service_id: string) => apiCall.get(`/service-options?service_id=${service_id}`),
            eventGetUserServiceFormOptions: (id: string) => apiCall.get(`/service-options?service_id=${id}`),
            eventGetUserServiceProviders: (id: string) => apiCall.get(`/providers?service_id=${id}`),
            eventGetUserNotifications: (page: number) => apiCall.get(`/notifications?page=${page}`),
            eventMarkOneNotificationAsRead: (id: string) => apiCall.post(`/notifications/mark-as-read/${id}`),
            eventMarkAllNotificationAsRead: () => apiCall.post(`/notifications/mark-as-read`),
            eventUserVerificationAccount: (formData: FormData) => apiCall.post(`/auth/add-card`, formData),
        },
        provider: {
            // auth
            eventMe: () => apiCall.get(`/auth/providers/me`),
            eventLogin: (formData: FormData) => apiCall.post(`/auth/providers/login`, formData),
            eventLogout: () => apiCall.post(`/auth/providers/logout`),
            eventLoginWithSocial: (formData: FormData) => apiCall.post(`/auth/login_with_social`, formData),
            eventRegister: (formData: FormData) => apiCall.post(`/auth/register`, formData),
            eventResetPassword: (formData: FormData) => apiCall.post(`/auth/forget-password`, formData),
            eventUpdate: (formData: FormData) => apiCall.post(`/auth/update`, formData),
            eventChangePassword: (FormData: FormData) => apiCall.post(`/auth/change-password`, FormData),
            eventCompleteData: (fd: FormData) => apiCall.post(`/auth/complete_data`, fd),
            eventDeleteProfile: (fd: FormData) => apiCall.post(`/auth/delete_account`, fd),


            eventGetOrderStatistics: () => apiCall.get(`/auth/providers/stats`),
            eventGetOrder: (status: string, type: OrderType) => apiCall.get(`/providers/service-orders?status=${status}&type=${type}`),
        },
        shared: {
            eventGetCountries: () => apiCall.get(`/countries`),
            eventGetCurrencies: () => apiCall.get(`/currencies`),
            eventGetStatistics: () => apiCall.get(`/statistics`),
            eventGetLandingBanners: () => apiCall.get(`/banners`),
            eventGetServicesParents: () => apiCall.get(`/services`),
            eventGetServicesChildOfParent: (id: string) => apiCall.get(`/services?parent_id=${id}`),
            eventGetServiceShow: (id: string) => apiCall.get(`/services/${id}`),
        }



    };
};