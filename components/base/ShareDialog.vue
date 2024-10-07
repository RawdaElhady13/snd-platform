<script setup lang="ts">
const props = defineProps(['loading', 'dialog'])
const shareApp = (appName: 'telegram' | 'messanger' | 'whatsapp') => {
    const text = "Check this out!";
    const url = window.location.href;
    let appUrl = '';
    if (appName == 'whatsapp') {

        appUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
    }
    if (appName == 'telegram') {

        appUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    }
    if (appName == 'messanger') {

        appUrl = `https://www.messenger.com/share/?link=${encodeURIComponent(url)}&app_id=YOUR_APP_ID`;
    }
    window.open(appUrl, '_blank');
}

</script>


<template>
    <v-dialog v-model="props.dialog" max-width="350">
        <template v-slot:activator="{ props: activatorProps }">
            <slot v-bind="activatorProps"></slot>
        </template>

        <template v-slot:default="{ isActive }">
            <v-card class="pb-7 pt-3 px-10" title="" rounded="lg">
                <h2 class="text-center mb-10">{{ $t('share_via') }}</h2>
                <slot name="text"></slot>
                <div class="d-flex justify-center ga-10 align-center">
                    <button @click="shareApp('whatsapp')"class="whatsApp-bg" ></button>
                    <button @click="shareApp('messanger')"  class="messanger-bg" ></button>
                    <button @click="shareApp('telegram')"  class="telegram-bg" ></button>
                </div>
            </v-card>
        </template>
    </v-dialog>
</template>


<style scoped lang="scss">
.whatsApp-bg {
    width: 45px;
    height: 45px;
    background: url('@/assets/img/icons/WhatsApp_icon.png') no-repeat center;
    background-size: contain;
}

.telegram-bg {
    width: 35px;
    height: 35px;
    background: url('@/assets/img/icons/telegram-icon.png') no-repeat center;
    background-size: contain;
}

.messanger-bg {
    width: 35px;
    height: 35px;
    background: url('@/assets/img/icons/messanger-icon.png') no-repeat center;
    background-size: contain;
}
</style>