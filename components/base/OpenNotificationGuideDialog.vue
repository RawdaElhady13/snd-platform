<template>
    <v-dialog v-model="props.dialog">


        <v-card class="px-13 pt-6 pb-16" rounded="lg">
            <!-- <v-radio-group inline row color="primary" v-model="selectedBrowser">
                <v-radio label="Google Chrome" value="Google Chrome"></v-radio>
                <v-radio label="Microsoft Edge" value="Microsoft Edge"></v-radio>
            </v-radio-group> -->

            <div class="d-flex justify-end">
                <v-btn @click="handleCloseDialog" density="compact" variant="tonal" icon="">
                    <v-icon>mdi mdi-close</v-icon>
                </v-btn>
            </div>
            <h2 class="text-grey-darken-3 mb-3">Allow SND to send you notifications?</h2>
            <p class="text-grey font-size-large">some main features require to allow notifications permission</p>

            <v-stepper v-if="isChrome" v-model="step" flat color="primary" :next-text="step < 3 ? 'Next' : 'Ok'"
                :class="{ 'change': step == 3 }" prev-text="previous" class='notification-stepper px-5 py-6'
                :items="['', '', '']">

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
                        <v-btn v-else @click="handleCloseDialog">
                            <span class="text-primary">{{ $t("ok") }}</span> </v-btn>
                    </div>
                </template>
            </v-stepper>



            <div v-if="!isChrome">
                <v-sheet class="my-10 d-flex align-center justify-center">
                    <v-img width="400" height="300" :src="heros.hero_17"></v-img>
                </v-sheet>
                <div class="d-flex justify-end">
                    <v-btn elevation="0" variant="plain" density="compact">

                        <span class="text-primary  font-size-large  ">Ok</span>
                    </v-btn>
                </div>
            </div>
        </v-card>
    </v-dialog>


</template>

<script setup lang="ts">
import { heros, icons } from "~/core/manager/AssetsManager";
const step = ref(0)
const props = defineProps(['dialog'])
const emits = defineEmits(['close-notification-dialog']);
const selectedBrowser = ref('Microsoft Edge')


const handleCloseDialog = () => {
    emits('close-notification-dialog')
}

const isChrome = ref(false)


onMounted(()=>{
    if (window.navigator.userAgent.includes('Chrome')) {
        isChrome.value = true
    }
     if (window.navigator.userAgent.includes('Edge')) {
        isChrome.value = false
    }

})

</script>

<style scoped></style>