<template>
    <v-footer theme="dark" app name="footer" class="app-footer align-start pt-16 pb-16">
        <v-container class="position-relative">
            <v-row >
                <v-col cols="12" md="5">
                    <div class="">
                        <img :src="brand.logo" alt="" class="brand-logo-img">
                        <p class="description text-sm-center mt-10">
                            {{  $t('shared.app_footer.description')  }}
                        </p>
                    </div>
                </v-col>
                <v-col cols="12" md="3" class="ms-auto">
                    <div class="">
                        <div class="w-100 footer-links d-flex align-center justify-space-between ga-3">
                            <NuxtLink v-for="item in layoutStore.footerLinks" class="text-decoration-none font-weight-medium text-brand-color-text-default" :to="item.link"> {{ $t(`${item.t_name}`) }} </NuxtLink>
                        </div>

                        <div class="social-links-wrap d-flex justify-end ga-2 pt-10">
                            <v-btn icon color="transparent">
                                <v-icon size="35"> mdi-instagram </v-icon>
                            </v-btn>
                            <v-btn icon color="transparent">
                                <v-icon size="35"> mdi-facebook </v-icon>
                            </v-btn>
                        </div>
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </v-footer>
</template>

<script setup>
import { brand } from '~/core/manager/AssetsManager';
import { useLayoutStore } from '~/stores/layout';


const layoutStore = useLayoutStore()

</script>

<style lang="scss" scoped>

.app-footer {
    width: 100%;
    background-color: rgb(var(--v-theme-secondary));

    &::before {
        content: '';
        width: 100%;
        height: 100%;
        background: url('@/assets/img/accessories/acc-1.png') no-repeat center center;
        background-size: 100% 100%;
        position: absolute;
        left: 0;
        bottom: 0;
    }

    .brand-logo-img {
        width: 135px;
        height: 50px;
        object-fit: contain;
    }
}

</style>