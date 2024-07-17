<script setup lang="ts">


const notificationsStore = useNotificationsStore();
const { markAsRead } = useNotificationsStore();
const { notifications, orderNotifications } = storeToRefs(notificationsStore);
// const loading = ref(false);



definePageMeta({middleware:'auth'})
onMounted(() => {

    // loading.value = true;
    // fetchNotifications()
    // .finally(() => {
    //     loading.value = false;
    // })
})
</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
        <v-container>
            <p class="font-weight-black mt-16 mb-6 font-size-large ">Notifications for orders</p>

            <UserOrdersCardsNotificationCard v-if="notifications" v-for="(item, index) in orderNotifications"
                :notification="item" @mark-read="markAsRead(item.id, index)" />

            <!-- <div class="w-100 d-flex justify-end">
                <v-btn class="text-surface" color="primary" @click="markAllRead">Mark all as read</v-btn>
            </div> -->

        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped></style>
