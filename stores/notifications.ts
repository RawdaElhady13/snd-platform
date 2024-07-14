/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import { useNotification } from "@kyvg/vue3-notification";
import type { Meta, ResponseData } from "~/interfaces/response/response.interface";
import type { Notification } from "~/interfaces/user/notifications/notification.interface";
import { getMessaging, getToken, onMessage,  } from "firebase/messaging";
import { signInAnonymously } from "firebase/auth";


export const useNotificationsStore = defineStore('notifications', () => {


    /*##########[ DEFINES ]##########*/
    const { notify } = useNotification()
    const sharedStore = useSharedStore();

    /*##########[ STATE ]##########*/
    const notifications = ref<Notification[]>([]);
    const meta = ref<Meta | null>(null)
    const page = ref(1);
    const notificationType = ref('');
    const loading = ref(false);
    const showLoadMoreBtn = ref(false);
    const messagingD = ref();


    const init = async () => {

        // await signInAnonymously(auth)
        // getDeviceToken();
    
        onMessage(initializeFirebaseMessaging().firebaseMessaging, (payload) => {
            console.log('Message received. ', payload);
            // ...
    
            notify({
                type: 'success',
                title: payload.notification?.title,
                text: payload.notification?.body
            })
        });
    }



    /*##########[ COMPUTED ]##########*/
    /*##########[ ACTIONS ]##########*/
    const fetchNotifications = async () => {
        await useAppFetch<ResponseData<Notification>>()
            .eventGetUserNotifications(page.value).then((response) => {
                notifications.value = response.data
                meta.value = response.meta;

                if (meta.value.current_page < meta.value.last_page) {
                    showLoadMoreBtn.value = true;
                } else {
                    showLoadMoreBtn.value = false;
                }
            })
            .catch((error) => {
                sharedStore.SET_ERROR(error)
            })
            .finally(() => {
            })
    }
    const loadMoreHandler = () => {
        if (!loading.value) return;
        if (!meta.value) return;

        // increament page value
        page.value++;

        // check if max page number is >= last_page set last_page value to current page
        if (meta.value.current_page >= meta.value.last_page) {
            page.value = meta.value.last_page;
            return;
        }

        // fetch data of new page
        fetchNotifications();
    };
    const markAsRead = (id: number, index: number) => {


        useAppFetch()
            .eventMarkOneNotificationAsRead(id.toString()).then(() => {
                notifications.value[index].is_read = true;
            })
            .catch((error) => {
                sharedStore.SET_ERROR(error)
            })
    }
    const markAllRead = () => {
        useAppFetch().eventMarkAllNotificationAsRead().then(() => {
            notifications.value.forEach((item) => {
                item.is_read = true;
            })
        })
    }




    return {
        notifications,
        meta,
        page,
        notificationType,
        messagingD,
        init,
        fetchNotifications,
        markAsRead,
        markAllRead
    }
})
