<script setup lang="ts">

const sharedStore = useSharedStore();

const { askForNotificationDialog } = storeToRefs(sharedStore);


const askForPermission = async () => {
    await Notification.requestPermission()
    .then(async function (permission) {
        if (permission === "granted") {
            // If the user accepts, create a notification
            // new Notification("Thank you for enabling notifications!");
            
        } else {
            // alert("Notifications are disabled. You can enable them in your browser settings.");
        }
    })
    .finally(() => {

        askForNotificationDialog.value = false;
    })
}

</script>


<template>
    <v-dialog v-model="askForNotificationDialog" max-width="300">
        <template v-slot:default="{ isActive }">
            <v-card rounded="lg">
                <v-card-text class="text-h6 text-center pt-6 pb-0">
                    <v-icon size="40" color="primary"> mdi-bell-outline </v-icon>
                    <p class="mt-3">
                        Allow <span class="font-weight-bold"> SND</span> to send you
                        <br />
                        notifications?
                    </p>
                    <p class="mt-3 text-error text-body-2">
                        some main features require to allow notifications permission
                    </p>
                </v-card-text>
                <div class="py-5 px-3 ga-1 d-flex flex-column align-center justify-center action-wrap">
                    <v-btn class="rounded-t-lg rounded-b-0 font-size-small text-white" block color="primary"
                        @click="askForPermission"> Allow </v-btn>
                    <v-btn variant="tonal" class="rounded-t-0 rounded-b-lg font-size-small" block color="primary"
                        @click="isActive.value = false"> Don't Allow </v-btn>
                </div>
            </v-card>
        </template>
    </v-dialog>
</template>

<style scoped></style>