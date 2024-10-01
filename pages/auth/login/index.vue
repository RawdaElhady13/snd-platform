<script setup lang="ts">
import { SharedRoutes } from '~/core/manager/RoutesManager';



const {t}= useI18n();
definePageMeta({
    layout: "auth-blank"
})
const cardName=ref(t('login_snd'))

</script>


<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">

        <v-container>
            <v-row>
                <v-col cols="12" md="9" xl="6" class="mx-auto">
                    <AuthFormCard :title="cardName" :backPath="SharedRoutes.home">
                        <AuthLoginForm    />
                    </AuthFormCard>
                </v-col>
            </v-row>
        </v-container>
    </v-sheet>
</template>



<style lang="scss" scoped></style>