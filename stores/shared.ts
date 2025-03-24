/*##########[ IMPORTS ]##########*/
import { useNotification } from "@kyvg/vue3-notification";
import { defineStore } from "pinia";
import  { UserRoutes } from "~/core/manager/RoutesManager";
import type { ResponseError, ResponseWithValue } from "~/interfaces/response/response.interface";
import type { whatsappData } from "~/interfaces/shared/shared.interface";





export const useSharedStore = defineStore("shared", () => {

 
    /*##########[ DEFINES ]##########*/
    const pageLoading = ref(false);
    const askForNotificationDialog = ref(false);
    const whatsapPhone=ref('')
    /*##########[ STATE ]##########*/
    const responseError = ref<ResponseError>()
    /*##########[ COMPUTED ]##########*/
    /*##########[ MUTATIONS ]##########*/
    const SET_ERROR = (error: any) => {
        try {

            if (error.data) {

                responseError.value = error.data

                if(responseError.value?.error.status_code == 401) {
                    // unauthorized redirect

                    goTo(UserRoutes.login)
                }
                notifyAlert('error',  responseError.value?.error.message)

            

            }

        } catch (error) {

        }
    };
    const RESET_ERROR = () => {
        responseError.value = undefined;
    }
    const fetchWhatsapPhone=async()=>{
        useAppFetch<ResponseWithValue<whatsappData>>().shared.eventGetWhatsapPhone().then((response)=>{
           whatsapPhone.value=response.data['whats-up']
        })

    }
    /*##########[ ACTIONS ]##########*/

    return {
        responseError,
        pageLoading,
        askForNotificationDialog,
        SET_ERROR,
        RESET_ERROR,
        whatsapPhone,
        fetchWhatsapPhone
    };
});