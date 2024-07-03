<template>
    <v-app>

        <SharedAppNavbar v-model="navDrawer" />

        <SharedAppNavDrawer v-model="navDrawer"></SharedAppNavDrawer>
        
        <v-layout>

            <v-main>
                <v-sheet class="d-flex  flex-column   justify-center align-center" height="100vh" v-if="error && error.statusCode >= 500">
                    <v-img width="100%" max-width="600" height="600" :src="heros.hero_13">
                    </v-img>
                    <v-btn :prepend-icon="$vuetify.locale.isRtl ? 'mdi-arrow-right' : 'mdi-arrow-left'" color="primary" class="text-surface mb-16" width="150" height="50" @click="$router.push(`${RoutesManager.home}`)">Back To Home</v-btn>
                    
                </v-sheet>
                <v-sheet  class="d-flex flex-column justify-center align-center " height="100vh" v-if="error?.statusCode == 404">
                    <v-img width="100%" max-width="600" height="600" :src="heros.hero_12">
                    </v-img>
              <v-btn :prepend-icon="$vuetify.locale.isRtl ? 'mdi-arrow-right' : 'mdi-arrow-left'" color="primary" class="text-surface mb-16" width="150" height="50" @click="$router.push(`${RoutesManager.home}`)">Back To Home</v-btn>
                </v-sheet>
            </v-main>
        </v-layout>
    </v-app>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
import { heros } from './core/manager/AssetsManager';
import RoutesManager from './core/manager/RoutesManager';

const props = defineProps({
    error: Object as () => NuxtError
})
/*##########[ DEFINES ]##########*/
const navDrawer = ref(false);

// const handleError = () => clearError({ redirect: '/' })
</script>

<style lang="scss" scoped></style>