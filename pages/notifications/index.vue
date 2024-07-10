<script setup lang="ts">


const notificationsStore = useNotificationsStore();
const { markAllRead, markAsRead, fetchNotifications } = useNotificationsStore();
const { notifications } = storeToRefs(notificationsStore);
const loading = ref(false);




onMounted(() => {

    loading.value = true;
    fetchNotifications()
    .finally(() => {
        loading.value = false;
    })
})
</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
        <v-container>
            <p class="font-weight-black mt-16 mb-6 font-size-large ">Notifications for orders</p>

            <UserOrdersCardsNotificationCard v-if="notifications" v-for="(item, index) in notifications"
                :notification="item" @mark-read="markAsRead(item.id, index)" />

            <div class="w-100 d-flex justify-end">
                <v-btn class="text-surface" color="primary" @click="markAllRead">Mark all as read</v-btn>
            </div>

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