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

            if (error.data) {
                
                responseError.value = error.data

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