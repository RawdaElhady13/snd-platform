/*##########[ IMPORTS ]##########*/
import { useNotification } from "@kyvg/vue3-notification";
import { defineStore } from "pinia";
import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseError } from "~/interfaces/response/response.interface";


https://app.triodj.com/auth/success?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3RyaW9kai5jb20vYXV0aC9nb29nbGUvY2FsbGJhY2siLCJpYXQiOjE3MTk0MTMyMTcsImV4cCI6MjMxOTQxMzE1NywibmJmIjoxNzE5NDEzMjE3LCJqdGkiOiJSdEplU0VTNllKY1lFRTQxIiwic3ViIjoiOTQiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.RqFzhUEU4x8peyi4yAAlZZfl5Oec6bOse14tITLBqSE&signed_in=


export const useSharedStore = defineStore("shared", () => {

    const {  notify } = useNotification()
    /*##########[ DEFINES ]##########*/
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

                    goTo(RoutesManager.login)
                }

                notify({
                    title: responseError.value?.error.message,
                    type: "error"
                })

            }

        } catch (error) {

        }
    };
    const RESET_ERROR = () => {
        responseError.value = undefined;
    }
    /*##########[ ACTIONS ]##########*/

    return {
        responseError,
        SET_ERROR,
        RESET_ERROR
    };
});