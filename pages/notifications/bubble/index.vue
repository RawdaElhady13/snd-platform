<script setup lang="ts">


const notificationsStore = useNotificationsStore();
const { fetchNotifications } = useNotificationsStore();
const { markAsRead } = useNotificationsStore();
import { heros } from "~/core/manager/AssetsManager";
const { bubbleNotification } = storeToRefs(notificationsStore);
const loading = ref(false);



definePageMeta({ middleware: 'auth' })
onMounted(() => {
    loading.value = true
    fetchNotifications().finally(() => {
        loading.value = false

    });
})
</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
        <v-container>
            <p class="font-weight-black mt-16 mb-6 font-size-large ">{{ $t('bubble_notification') }}</p>
            <template v-if="!loading">
                <UserOrdersCardsNotificationCard v-for="(item, index) in bubbleNotification" :notification="item"
                    @mark-read="markAsRead(item.id, index)" />

                <div v-if="!!!bubbleNotification.length" class="d-flex align-center justify-center flex-column">
                    <v-sheet color="transparent" width="100%" max-width="600"
                        :height="$vuetify.display.smAndDown ? '400' : '600'">
                        <v-img :src="heros.hero_11" width="100%" height="100%" contain> </v-img>
                    </v-sheet>
                    <BaseGradientBtn :ripple="false"> {{ $t('no_notification') }} </BaseGradientBtn>
                </div>
            </template>


            <div v-if="loading" class="d-flex justify-center align-center my-16">
                <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
            </div>
        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped></style>
