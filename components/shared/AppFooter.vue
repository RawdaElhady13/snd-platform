<template>
    <v-footer app name="footer" class="app-footer pt-16 px-0">
        <div class="wrap w-100">
            <v-container class="position-relative">
                <v-row >
                    <v-col cols="12" md="9">
                        <div class="">
                            <img :src="brand.logo" alt="" class="brand-logo-img">
                            <p class="font-size-large font-weight-medium mt-4 pe-5">
                                {{  $t('shared.app_footer.description')  }}
                            </p>
                        </div>
                    </v-col>
                    <v-col cols="12" md="3">
                        <div class="d-flex flex-column">
                            <h6 class="contact-info-title text-h5 mb-5 text-primary font-weight-medium">Contact Info</h6>
                            <a :href="`tel:${appInfo.contact.phone}`" class="text-brand-color-text-default font-size-large font-weight-medium mb-1"> {{ appInfo.contact.phone }} </a>
                            <a :href="`mailto:${appInfo.contact.email}`" class="text-brand-color-text-default font-size-large font-weight-medium mb-1">  {{ appInfo.contact.email }}  </a>
                            <a :href="`http://maps.google.com/?q=1200 ${appInfo.contact.address}`" target="_blank" class="text-brand-color-text-default font-size-large font-weight-medium mb-1"> {{ appInfo.contact.address }} </a>
                        </div>
                    </v-col>
                </v-row>
            </v-container>
            <div class="copyright pt-3 pb-1 font-weight-medium mt-10">
                {{ $t('shared.app_footer.copy_right') }}, {{ new Date().getFullYear() }}
            </div>
        </div>
    </v-footer>
</template>

<script setup>
import { brand } from '~/core/manager/AssetsManager';
import { useLayoutStore } from '~/stores/layout';
import { appInfo } from '~/core/config/app.config';


const layoutStore = useLayoutStore()

</script>

<style lang="scss" scoped>

.app-footer {
    width: 100%;
    background-color: rgb(var(--v-theme-surface));
    border-top: 1px solid rgb(var(--v-theme-primary));
    
    // &::before {
        //     content: '';
        //     width: 100%;
        //     height: 100%;
        //     background: url('@/assets/img/accessories/acc-1.png') no-repeat center center;
        //     background-size: 100% 100%;
        //     position: absolute;
        //     left: 0;
        //     bottom: 0;
        // }
        .contact-info-title {
            height: 50px;
        }
        
        .copyright {
            // height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            border-top: 1px solid rgb(var(--v-theme-primary));
    }

    .brand-logo-img {
        width: 135px;
        height: 50px;
        object-fit: contain;
    }
}

</style>