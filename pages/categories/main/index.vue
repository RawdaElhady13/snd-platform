<script setup>
import {bg, heros} from '~/core/manager/AssetsManager';
const heroHeight = ref('450px')


</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="categories-main pt-15">
        <v-container>
            <v-card width="100%" height="70vh" :image="bg.bg_4" class="d-flex align-end justify-end pa-10">

                <h1 class="text-h1"> الخدمات الرئيسية </h1>
            </v-card>

        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped></style>