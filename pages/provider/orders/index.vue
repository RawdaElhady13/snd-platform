<template>
    <v-sheet class="provider py-16">
        <ProviderOrdersCardsProviderMap />
        <ProviderOrdersCardsOrderStatistics  />
        <!-- <div class="d-flex justify-center align-center">
            <v-btn :href="`https://wa.me/${appInfo.contact.phone}`" class="px-8" rounded="lg" height="50"
                color="green">Connect us via Whatsapp
                <v-img class="mx-8" width="30" height="30" :src="icons.whatsappIcon"></v-img>
            </v-btn>
        </div> -->
    </v-sheet>
</template>

<script setup lang="ts">
import { icons } from "~/core/manager/AssetsManager";
import { appInfo } from "~/core/config/app.config";

definePageMeta({middleware : ['auth' ,'snd-provider']})

</script>

<style scoped></style>