<script setup lang="ts">

import { Notifications } from '@kyvg/vue3-notification';
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Notification } from '~/interfaces/user/notifications/notification.interface';

const notifications = ref<Notification[]>([])
const sharedStore = useSharedStore();
const loading = ref(false);


const fetchNotification = () => {
    useAppFetch<ResponseData<Notification>>().eventGetUserNotifications().then((response) => {
        notifications.value = response.data
    })
        .catch((error) => {
            sharedStore.SET_ERROR(error)
        })
        .finally(() => {
            loading.value = false;
        })
}

// create method to mark one as read 
/**
 * accept 2 params (id, index)
 * if request success
 * access the current object in the notification list  by index
 * and change is_read status to true
 */

const markRead = (id: number, index: number) => {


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



onMounted(() => {
    fetchNotification();
})
</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
        <v-container>
            <p class="font-weight-black mt-16 mb-6 font-size-large " >Notifications for orders</p>
            <template v-for="(item, index) in notifications">
               
                <v-card v-if="item.type == getParam('notification-type')" class="pa-5 mb-5 "
                    :class="[$vuetify.display.smAndDown ? 'flex-column ga-3' : '', item.is_read ? 'card-border-not-read' : 'card-border-read']"
                    rounded="lg">


                    <div class="d-flex justify-space-between">

                        <span>
                            <v-icon @click="markRead(item.id, index)" v-if="!item.is_read" size="25"
                                color="blue-grey-lighten-1">mdi-close-box</v-icon>
                        </span>

                        <div class=" d-flex align-center ga-2" :class="item.is_read ? '' : 'text-primary'">
                            <v-icon size="20" icon="mdi-clock-outline"
                                :color="item.is_read ? 'blue-grey-lighten-1' : 'primary'"></v-icon>
                            <p class='font-size-meduim'> {{ item.created_at }}</p>
                        </div>
                    </div>
                    <div class="d-flex ps-0 ps-md-16 mt-5 ga-4">
                        <v-avatar class="bg-blue-lighten-5">
                            <v-icon color="blue-darken-4" class="icon-border">mdi-check-circle</v-icon>
                        </v-avatar>
                        <div class="d-flex flex-column">
                            <h5 class=" text-h5 font-weight-bold font-size-large">{{ item.title }}</h5>
                            <span class="font-size-large">{{ item.body }}</span>
                        </div>

                    </div>
                </v-card>
            </template>

            <!-- <div class="w-100 d-flex justify-end">
                <v-btn class="text-surface" color="primary" @click="markAllRead">Mark all as read</v-btn>
            </div> -->

        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped>
.card-border-read {
    box-shadow: 0 0 0 0.5px #FFB200 !important;
}

.card-border-not-read {
    box-shadow: 0 0 0 0.5px grey !important;
}


// .icon-border{
//     box-shadow:0 0 0 0.5px rgb(99, 97, 97) !important;
//     border-radius: 50%;


// }</style>