<script setup>
import RoutesManager from "~/core/manager/RoutesManager";
const localePath = useLocalePath();

defineProps(['title'])

</script>



<template>
    <v-card class="py-12 px-md-16 px-10" rounded="xl" >
        <div class="d-flex flex-column  ga-5">
            <NuxtLink @click="$router.back()" class="text-primary pointer px-0 text-decoration-none"
                :ripple="false">
                <v-icon color="primary" :icon="$vuetify.locale.isRtl ? 'mdi-arrow-right' : 'mdi-arrow-left'" class="mr-2"></v-icon>
                    {{ $t('back') }}
            </NuxtLink>
            <h2 class="text-primary text-h4 mb-5 font-weight-black"> {{ title }} </h2>
        </div>

        <slot />
    </v-card>
</template>



<style lang="scss" scoped></style>