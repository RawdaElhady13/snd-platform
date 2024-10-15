import  { SharedRoutes } from "~/core/manager/RoutesManager";
import type { ResponseError } from "~/interfaces/response/response.interface";


export const SET_ERROR = (error: any) => {
    const responseError = ref<ResponseError>()
    try {

        if (error.data) {

            responseError.value = error.data

            if(responseError.value?.error.status_code == 401) {
                // unauthorized redirect

                goTo(SharedRoutes.login)
            }


            notifyAlert('error', responseError.value?.error.message)
        }

    } catch (error) {

    }
};

export const getRandomColor = () => {
    // Generate a random number between 0 and 0xFFFFFF (16777215)
    const randomColor = Math.floor(Math.random() * 16777215);
    // Convert the number to a hexadecimal string and pad with zeros if necessary
    const hexColor = '#' + randomColor.toString(16).padStart(6, '0');
    return hexColor;
}