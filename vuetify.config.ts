// vuetify.config.ts
import type { ExternalVuetifyOptions } from 'vuetify-nuxt-module'

console.log('here')
const light = {
    dark: false,
    colors: {
        "background": "#F8F6F9",
        "surface": "#FFFFFF",
        "on-surface": "#000000",
        "primary": "#000000",
        "secondary-lighten": "#161b22",
        "secondary": "#f6f8fa",
        "secondary-darken": "#161417",
        "error": "#B00020",
        "info": "#2196F3",
        "success": "#4CAF50",
        "warning": "#FB8C00",
        "brand-color-fancy": "#a42e9c",
        "brand-color-fancy-2": "#512DA8",
        "brand-color-text-default": "#24292f",
        "brand-color-text-muted": "#57606a",
        "brand-color-border-default": "#30363d",
        "brand-color-link-accent": "#0550ae",
        "brand-color-link-accent-muted": "#304d66",

    }
}
const dark = {
    dark: true,
    colors: {
        "background": "#000000",
        "surface": "#000000",
        "on-surface": "#ffffff",
        "primary": "#ffffff",
        "secondary-lighten": "#161b22",
        "secondary": "#0d1117",
        "secondary-darken": "#161417",
        "error": "#B00020",
        "info": "#2196F3",
        "success": "#4CAF50",
        "warning": "#FB8C00",
        "brand-color-fancy": "#a42e9c",
        "brand-color-fancy-2": "#512DA8",
        "brand-color-text-default": "#ffffff",
        "brand-color-text-muted": "#8b949e",
        "brand-color-border-default": "#30363d",
        "brand-color-link-accent": "#79c0ff",
        "brand-color-link-accent-muted": "#304d66",
    },
};


export default {
    /* vuetify options */
    theme: {
        defaultTheme: "light",
        themes: {
            dark,
            light,
        }
    },
    // defaults: {
    //     global: {
    //     },
    //     VCard: {
    //         // elevation: 0,
    //     },
    //     VBtn: {
    //         // height: '48px',
    //         // rounded: "lg",
    //         // class: "text-body-1 font-weight-medium"
    //     },
    // }
} satisfies ExternalVuetifyOptions