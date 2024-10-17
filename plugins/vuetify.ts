import { defineNuxtPlugin } from '#imports'

export default defineNuxtPlugin((nuxtApp) => {

    const layoutStore = useLayoutStore();
    const sharedStore = useSharedStore();
    const { pageLoading } = storeToRefs(sharedStore);
    const { isVuetifyReady } = storeToRefs(layoutStore);
    const colorModeCookie = useCookie('colorModeCookie');

    nuxtApp.hook('app:beforeMount', () => {
        pageLoading.value = true;

    })
    nuxtApp.hook('page:loading:end', () => {
        pageLoading.value = false;
        
    })

    nuxtApp.hook('vuetify:before-create', ({ vuetifyOptions }) => {
        // update vuetifyOptions

        if (vuetifyOptions.theme) {
            vuetifyOptions.theme.defaultTheme= colorModeCookie.value  || 'light'
        }
    })

    nuxtApp.hook('vuetify:ready', (vuetify) => {
        // your logic here

        isVuetifyReady.value = true;
        
    })
})


