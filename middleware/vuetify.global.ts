
export default defineNuxtRouteMiddleware((to, from) => {

    const nuxtApp = useNuxtApp();

    const { localeProperties } = nuxtApp.$i18n;
    const { current } = nuxtApp.$vuetify.theme;
    
    if (import.meta.client) {
        
        const ltrEl = document.querySelectorAll('.v-locale--is-ltr');
        const themeEl = document.querySelectorAll('.v-theme--light');

        if (localeProperties.value.dir === 'rtl' && ltrEl.length) {

            ltrEl.forEach(el => {
                el.classList.remove('v-locale--is-ltr');
                el.classList.add('v-locale--is-rtl');
            })
        }
        if (current.value.dark && themeEl.length) {

            themeEl.forEach(el => {
                el.classList.remove('v-theme--light');
                el.classList.add('v-theme--dark');
            })
        }
    }

})