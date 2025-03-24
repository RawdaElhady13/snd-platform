import type { OrderType } from "~/interfaces/shared/shared.interface";

export const useAppFetch = <T>() => {
    let token: string = "";

    const tokenCookie = useCookie('tokenCookie');
    const localeCookie = useCookieLocale()

    token = tokenCookie.value || "";

    const config = useRuntimeConfig();
    // const BASE_URL = process.env.NODE_ENV === 'production' ?  config.public.apiBaseURLPro : config.public.apiBaseURLDev;
    const BASE_URL = config.public.apiBaseURLDev;

    interface test { status: string, type?: string, page?: number }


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
            //USER AUTH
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
            eventVerificationAccount: (formData: FormData) => apiCall.post(`/auth/add-card`, formData),



            //USER ORDER
            eventMakeOrder: (formData: FormData) => apiCall.post(`/service-orders`, formData),
            eventSaveOrder: (formData: FormData) => apiCall.post(`/service-orders/save`, formData),
            eventRelistOrder: (id: string, formData: FormData) => apiCall.post(`/service-orders/${id}/edit`, formData),
            eventCancelOrder: (id: string) => apiCall.post(`/service-orders/${id}/cancel`),
            eventGetOrders: (status: string, type: OrderType, page: number) => apiCall.get(`/service-orders?status=${status}&type=${type}&page=${page}`),
            eventGetOrder: (id: string) => apiCall.get(`/service-orders/${id}`),
            eventAddRating: (id: string, formdata: FormData) => apiCall.post(`/service-orders/${id}/rate`, formdata),
            eventGetUserOrderBids: (id: string) => apiCall.get(`/service-order-bids?service_order_id=${id}`),
            eventOrderBidsAccept: (id: string) => apiCall.post(`/service-order-bids/${id}/accept`),
            eventOrderBidsReject: (id: string) => apiCall.post(`/service-order-bids/${id}/reject`),
            eventGetOrderOptions: (service_id: string) => apiCall.get(`/service-options?service_id=${service_id}`),
            eventGetUserServiceFormOptions: (id: string) => apiCall.get(`/service-options?service_id=${id}`),
            eventGetUserServiceProviders: (id: string) => apiCall.get(`/providers?service_id=${id}`),



            //USER ADDRESS
            eventAddCity: (fd: FormData) => apiCall.post(`/cities/add`, fd),
            eventActivateCity: (formData: FormData) => apiCall.post(`/cities/update`, formData),
            eventdDeleteCity: (formdata: FormData) => apiCall.post(`/cities/remove`, formdata),



            //USER TICKETS
            eventAddComplaints: (formData: FormData) => apiCall.post(`/tickets/store`, formData),
            eventGetTickets: () => apiCall.get(`/tickets`),
            eventGetTicketItem: (id: string) => apiCall.get(`/tickets/${id}/show`),
            eventDeleteTicket: (id: string) => apiCall.delete(`/tickets/${id}/delete`),
            eventAddMessage: (formData: FormData) => apiCall.post(`/tickets/add_message`, formData),

            // USER NOTIFICATION
            eventGetNotifications: (page: number) => apiCall.get(`/notifications?page=${page}`),
            eventMarkOneNotificationAsRead: (id: string) => apiCall.post(`/notifications/mark-as-read/${id}`),
            eventMarkAllNotificationAsRead: () => apiCall.post(`/notifications/mark-as-read`),


             //USER STATISTICS
 
            eventGetStatisticsServices:(data_from:string , data_to:string) => apiCall.get(`/user/statistics?date_from=${data_from}&date_to=${data_to}`),
        },
        provider: {
            // PROVIDER AUTH
            eventMe: () => apiCall.get(`/auth/providers//me`),
            eventLogin: (formData: FormData) => apiCall.post(`/auth/providers/login`, formData),
            eventLogout: () => apiCall.post(`/auth/providers/logout`),
            eventLoginWithSocial: (formData: FormData) => apiCall.post(`/auth/providers/login_with_social`, formData),
            eventRegister: (formData: FormData) => apiCall.post(`/auth/providers/register`, formData),
            eventResetPassword: (formData: FormData) => apiCall.post(`/auth/providers/forget-password`, formData),
            eventUpdate: (formData: FormData) => apiCall.post(`/auth/providers/update`, formData),
            eventChangePassword: (FormData: FormData) => apiCall.post(`/auth/providers/change-password`, FormData),
            eventCompleteData: (fd: FormData) => apiCall.post(`/auth/providers/complete_data`, fd),
            eventDeleteProfile: (fd: FormData) => apiCall.post(`/auth/providers/delete_account`, fd),
            eventGetVerificationAccountDocuments: () => apiCall.get(`/auth/providers/verifications`),
            eventVerificationAccount: (formData: FormData) => apiCall.post(`/auth/providers/verifications`, formData),
            eventDocuments: () => apiCall.get('/auth/providers/documents'),



            //PROVIDER ORDER
            eventGetOrderStatistics: () => apiCall.get(`/auth/providers/stats`),
            eventGetOrderOptions: (service_id: string) => apiCall.get(`/service-options?service_id=${service_id}`),
            eventCancelOrder: (id: string) => apiCall.post(`/service-orders/${id}?`),
            eventGetOrders: ({ status, type = 'all', page = 1 }: { status: string, type?: string, page?: number }) => apiCall.get(`/providers/service-orders?status=${status}&type=${type}&page=${page}`),
            eventGetOrder: (id: string, status: string) => apiCall.get(`/providers/service-orders/${id}?status=${status}&type=all`),
            eventAddRating: (id: string, formdata: FormData) => apiCall.post(`/providers/service-orders/${id}/user/rate`, formdata),
            eventOrderAcceptReject: (status: string, id: string, formData: FormData | undefined = undefined) => apiCall.post(`/providers/service-orders/${id}?status=${status}`, formData),
            eventOrderMakeBid: (price: string, note: string, serviceOrderId: string, currencyId: string) => apiCall.post(`/providers/service-order-bids?price=${price}&note=${note}&service_order_id=${serviceOrderId}&currency_id=${currencyId}`),
            eventOrderUpdateBid: (providerBidId:string,price: string, note: string, currencyId: string) => apiCall.post(`/providers/service-order-bids/edit?provider_bid_id=${providerBidId}&price=${price}&note=${note}&currency_id=${currencyId}`),
            eventDeleteOrder: (id: string) => apiCall.post(`/providers/service-order-bids/remove?provider_bid_id=${id}`),


            //PROVIDER ADDRESS
            eventAddCity: (fd: FormData) => apiCall.post(`/cities/add`, fd),
            eventActivateCity: (formData: FormData) => apiCall.post(`/cities/update`, formData),
            eventdDeleteCity: (formdata: FormData) => apiCall.post(`/cities/remove`, formdata),



            //PROVIDER TICKETS
            eventGetTickets: () => apiCall.get(`/providers/tickets`),
            eventGetTicketItem: (id: string) => apiCall.get(`/providers/tickets/${id}/show`),
            eventDeleteTicket: (id: string) => apiCall.delete(`/providers/tickets/${id}/delete`),
            eventAddMessage: (formData: FormData) => apiCall.post(`/providers/tickets/add_message`, formData),
            eventAddComplaints: (formData: FormData) => apiCall.post(`/providers/tickets/store`, formData),



            //PROVIDER NOTIFICATION
            eventGetNotifications: (page: number) => apiCall.get(`/providers/notifications?page=${page}`),
            eventMarkOneNotificationAsRead: (id: string) => apiCall.post(`/providers/notifications/mark-as-read/${id}`),
            eventMarkAllNotificationAsRead: () => apiCall.post(`/providers/notifications/mark-as-read`),


            //PROVIDER SERVICES
            eventGetChildServices: () => apiCall.get(`/services/provider/list`),
            eventGetServicesParent: () => apiCall.get(`/services/provider`),
            eventGetChildOfParent: (id: string) => apiCall.get(`/services/${id}`),
            eventAddService: (id: FormData) => apiCall.post(`/auth/providers/add-services`, id),
            eventDeleteService: (id: FormData) => apiCall.post(`/auth/providers/remove-services`, id),

           //PROVIDER TRUCKS
           eventGetTruckOfSubService:(id:string)=>apiCall.get(`/providers/services/list_options_details?service_id_provider=${id}&provider_id`),
           eventGetTruckOptions:(id:string)=>apiCall.get(`/providers/service-options?service_id_provider=${id}`),
           eventGetDetailsOfTruck:(truckId:string,serviceId:string)=>apiCall.get(`/providers/services/list_options_details?service_id_provider=${serviceId}&provider_option=${truckId}`),
           eventAddTruck:(fd:FormData)=>apiCall.post(`/providers/services/add_options_details`,fd),
           eventUpdateTruck:(fd:FormData,id:string)=>apiCall.post(`/providers/services/edit_options_details/${id}`,fd),
      


           //PROVIDER STATISTICS

           eventGetStatisticsServices:(data_from:string , data_to:string) => apiCall.get(`/provider/statistics?date_from=${data_from}&date_to=${data_to}`),



        },
        shared: {
            eventGetCountries: () => apiCall.get(`/countries`),
            eventGetCity: () => apiCall.get(`/cities`),
            eventGetCurrencies: () => apiCall.get(`/currencies`),
            eventGetLandingBanners: () => apiCall.get(`/banners`),
            eventGetServicesParents: () => apiCall.get(`/services`),
            eventGetServicesChildOfParent: (id: string) => apiCall.get(`/services?parent_id=${id}`),
            eventGetServiceShow: (id: string) => apiCall.get(`/services/${id}`),
            eventGetStatistics:()=> apiCall.get('/statistics') ,
            eventGetWhatsapPhone:()=>apiCall.get('/auth/get-whatsup')
        }



    };
};