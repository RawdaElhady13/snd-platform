<template>
    <v-dialog v-model="isOpened" max-width="700">

        <v-card class="px-13 pt-6 pb-16" rounded="lg">
            <!-- <v-radio-group inline row color="primary" v-model="selectedBrowser">
                <v-radio label="Google Chrome" value="Google Chrome"></v-radio>
                <v-radio label="Microsoft Edge" value="Microsoft Edge"></v-radio>
            </v-radio-group> -->

            <div class="d-flex justify-end">
                <v-btn @click="closeDialog" density="compact" variant="tonal" icon="">
                    <v-icon>mdi mdi-close</v-icon>
                </v-btn>
            </div>
            <h2 class="text-grey-darken-3 mb-3">Allow SND to send you notifications?</h2>
            <p class="text-grey font-size-large">some main features require to allow notifications permission</p>

            <v-stepper v-if="browserType === 'Chrome'" v-model="step" flat color="primary"
                :next-text="step < 3 ? 'Next' : 'Ok'" :class="{ 'change': step == 3 }" prev-text="previous"
                class='notification-stepper px-5 py-6' :items="['', '', '']">

                <template v-slot:item.1>

                    <v-sheet class="my-10 d-flex align-center justify-center">
                        <v-img width="400" height="300" :src="heros.hero_17"></v-img>
                    </v-sheet>
                </template>
                <template v-slot:item.2>
                    <v-sheet class="my-10 d-flex align-center justify-center">
                        <v-img width="400" height="300" :src="heros.hero_18"></v-img>
                    </v-sheet>
                </template>

                <template v-slot:item.3>
                    <v-sheet class="my-10 d-flex align-center justify-center">
                        <v-img width="400" height="300" :src="heros.hero_19"></v-img>
                    </v-sheet>
                </template>

                <template v-slot:actions="{ prev, next }">
                    <div class="d-flex justify-space-between">
                        <v-btn variant="plain" :disabled="step <= 1" @click="prev">
                            <v-icon class="pt-1 px-5" color="text-grey-darken-3" size="20">mdi mdi-arrow-left</v-icon>
                            <span class="text-grey-darken-3"> {{ $t("prev") }}</span>
                        </v-btn>
                        <v-btn variant="plain" v-if="step < 3" @click="next">
                            <span class="text-primary"> {{ $t("next") }}</span>
                            <v-icon class="pt-1 px-5" color="primary" size="20">mdi mdi-arrow-right</v-icon>
                        </v-btn>
                        <v-btn v-else @click="closeDialog">
                            <span class="text-primary">{{ $t("ok") }}</span> </v-btn>
                    </div>
                </template>
            </v-stepper>

            <div v-if="browserType === 'Edge'">
                <v-sheet class="my-10 d-flex align-center justify-center">
                    <v-img width="400" height="300" :src="heros.hero_17"></v-img>
                </v-sheet>
                <div class="d-flex justify-end">
                    <v-btn @click="closeDialog" elevation="0" variant="plain" density="compact">
                        <span class="text-primary  font-size-large  ">Ok</span>
                    </v-btn>
                </div>
            </div>
        </v-card>
    </v-dialog>


</template>

<script setup lang="ts">
import { heros, icons } from "~/core/manager/AssetsManager";
// import { getBrowserType } from "~/utils";
const step = ref(0)
// const props = defineProps(['dialog'])
// const emits = defineEmits(['close-notification-dialog']);


const browserType = ref<string | undefined>('Unknown')
const isOpened = ref(false)

const closeDialog = () => {
    isOpened.value = false

}

// const handleCloseDialog = () => {
//     emits('close-notification-dialog')
// }

const getBrowserType = () => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes("Edg")) {
        return "Edge";
    } else {
        return 'Chrome'
    }
}
const getNotificationPermission = () => {
    if (Notification.permission == 'denied') {
        isOpened.value = true
    }
}
onMounted(() => {
    if (process.client) {
        console.log(navigator.userAgent)
        browserType.value = getBrowserType()
        console.log('browser type', browserType.value)

        getNotificationPermission()
    }

})



</script>

<style scoped></style>