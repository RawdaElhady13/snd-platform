/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import type { ResponseError } from "~/interfaces/response/response.interface";

export const useSharedStore = defineStore("shared", () => {
    /*##########[ DEFINES ]##########*/
    /*##########[ STATE ]##########*/
    const responseError = ref<ResponseError>()
    /*##########[ COMPUTED ]##########*/
    /*##########[ MUTATIONS ]##########*/
    const SET_ERROR = (error: any) => {
        try {

            let dataError: ResponseError;

            if (error.data) {

                const data = error.data;

                if (data.message) {

                    dataError = {
                        error: {
                            message: data.message,
                            ok: error.response.ok,
                            status_code: error.response.status,
                        },
                    };

                    responseError.value = dataError;
                } else {
                    dataError = data;
                    responseError.value = dataError;
                }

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