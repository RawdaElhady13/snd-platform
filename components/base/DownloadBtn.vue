<script setup>

onMounted(() => {

})
</script>

<template>
    <ClientOnly>
        <p v-if="$nuxt.isOffline" class="offline text-center text-h1 font-weight-bold"> You are offline </p>
        <p v-if="$nuxt.isOnline" class="offline text-center text-h1 font-weight-bold"> You are offline </p>
        <p class="offline text-center text-h1 font-weight-bold"> You are online </p>
        <div v-if="$pwa && ($pwa?.offlineReady || $pwa?.needRefresh)" class="pwa-toast" role="alert">
            <div class="message">
                <span v-if="$pwa.offlineReady">
                    App ready to work offline
                </span>
                <span v-else>
                    New content available, click on reload button to update.
                </span>
            </div>
            <button v-if="$pwa.needRefresh" @click="$pwa.updateServiceWorker()">
                Reload
            </button>
            <button @click="$pwa.cancelPrompt()">
                Close
            </button>
        </div>
        <div v-if="$pwa && $pwa?.showInstallPrompt && !$pwa?.offlineReady && !$pwa?.needRefresh" class="pwa-toast"
            role="alert">
            <div class="message">
                <span>
                    Install PWA
                </span>
            </div>
            <button @click="$pwa.install()">
                Install
            </button>
            <!-- <button @click="$pwa.cancelInstall()">
                Cancel
            </button> -->
        </div>
    </ClientOnly>
</template>
