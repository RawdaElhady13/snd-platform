import { defineNuxtPlugin } from '#imports'

export default defineNuxtPlugin((nuxtApp) => {

    const layoutStore = useLayoutStore();
    const { isVuetifyReady } = storeToRefs(layoutStore);

    nuxtApp.hook('vuetify:before-create', ({ vuetifyOptions }) => {
        // update vuetifyOptions
    })

    nuxtApp.hook('vuetify:ready', (vuetify) => {
        // your logic here

        isVuetifyReady.value = true;
        
    })
})