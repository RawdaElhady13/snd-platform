<template>
    <v-dialog max-width="500" v-model="showBubbleDialog" @update:model-value="handleOpenDialog">
            <v-card max-width="500" color="white" rounded="lg"
                class="py-7 px-10 mx-auto d-flex flex-column ga-4 align-center justify-center">
                <v-img width="100" height="100" src="~/assets/img/bubble-gift.png"></v-img>
                <span class="font-weight-bold ">title</span>
                <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </span>
            </v-card>
    </v-dialog>


</template>

<script setup lang="ts">
import RoutesManager from '~/core/manager/RoutesManager';
const notificationStore = useNotificationsStore()
const { showBubbleDialog } = storeToRefs(notificationStore)
const handleOpenDialog = () => {
    goTo(RoutesManager.notificationBubble)
}
</script>

<style scoped></style>