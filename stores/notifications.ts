/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import { useNotification } from "@kyvg/vue3-notification";
import type { Meta, ResponseData } from "~/interfaces/response/response.interface";
import type { Notification } from "~/interfaces/user/notifications/notification.interface";
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage,  } from "firebase/messaging";
// import { onBackgroundMessage } from "firebase/messaging/sw"
import { FIREBASE_APP } from "~/core/config/firebase.config";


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

    messagingD.value = getMessaging(FIREBASE_APP);

    const init = async () => {

        const messaging = await getMessaging(FIREBASE_APP);
    
        console.log(messaging)
    
        // Add the public key generated from the console here.
        getToken(messaging)
            .then(currentToken => {
    
                if (currentToken) {
                    // Send the token to your server and update the UI if necessary
                    // ...
    
                    console.log('currentToken', currentToken)
                } else {
                    // Show permission request UI
                    console.log('No registration token available. Request permission to generate one.');
                    // ...
    
                    Notification.requestPermission()
                        .then(function () {
                            
                            console.log('Notification permission granted.');
                            // TODO(developer): Retrieve a Instance ID token for use with FCM.
                            // ...
                        })
                        .catch(function (err) {
                            console.log('Unable to get permission to notify. ', err);
                        });
                }
            }).catch((err) => {
                console.log('An error occurred while retrieving token. ', err);
                // ...
            });
    
        onMessage(messaging, (payload) => {
            console.log('Message received. ', payload);
            // ...
    
            notify({
                type: 'success',
                title: payload.notification?.title,
                text: payload.notification?.body
            })
        });
    }


    // onBackgroundMessage(messaging, (payload) => {
    //     console.log('[firebase-messaging-sw.js] Received background message ', payload);
    //     // Customize notification here

    //     notify({
    //         type: 'success',
    //         title: payload.notification?.title,
    //         text: payload.notification?.body
    //     })
    //     // self.registration.showNotification(payload.notification?.title, notificationOptions);
    // });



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
