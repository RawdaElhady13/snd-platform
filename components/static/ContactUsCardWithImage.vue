<script setup>
import { bg } from '~/core/manager/AssetsManager';

</script>
<template>
    <v-card rounded="0" theme="dark" width="100%" :height="$vuetify.display.lgAndUp ? '80vh' : 'auto'" class="contact-us-card-with-image py-16 text-center">

        <template v-slot:image>
            <v-img width="100%" height="100%" cover position="top" :src="bg.bg_8" ></v-img>
        </template>

        <h2 class="text-h3 text-md-h2 text-lg-h1 mt-0 mt-md-16 pt-16 mb-5 font-weight-bold">
            من اجل تواصلك معنا
        </h2>

        <p class="text-h5 text-lg-h4 mb-5 mb-md-10">
            من اجل تواصلك معنا
        </p>

        <BaseGradientBtn color="primary" width="220px" height="48px" class="my-16 text-surface font-weight-bold"
            rounded="lg">
            Contact us
        </BaseGradientBtn>

    </v-card>
</template>


<style lang="scss" scoped></style>