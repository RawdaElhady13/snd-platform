import { defineNuxtPlugin } from '#imports'

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('vuetify:before-create', ({ vuetifyOptions }) => {
        // update vuetifyOptions
    })

    nuxtApp.hook('vuetify:ready', (vuetify) => {
        // your logic here
    })
})