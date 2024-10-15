import { SharedRoutes } from "~/core/manager/RoutesManager";
import type { ResponseError } from "~/interfaces/response/response.interface";


export const SET_ERROR = (error: any) => {
    const responseError = ref<ResponseError>()
    try {

        if (error.data) {

            responseError.value = error.data

            if (responseError.value?.error.status_code == 401) {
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
export const showAskForNotificationPermissionAfterCheck = () => {
    const sharedStore = useSharedStore();

    const { askForNotificationDialog } = storeToRefs(sharedStore);
    
    if (!askForNotificationDialog.value) {

        try {

            if (!("Notification" in window)) {
                alert("This browser does not support desktop notification");

            } else if (Notification.permission === "granted") {
                // If the user has already granted permission, create a notification
                // new Notification("You are already subscribed to notifications!");


            } else if (Notification.permission !== "denied") {
                // Otherwise, ask the user for permission

                askForNotificationDialog.value = true;
            } else {
                // The user has previously denied notifications
                // alert("You have denied notifications. To enable them, change your browser settings.");
            }
        } catch (error) {
            console.log('Firebase Notifications Permission error ', error);
        }
    }
}