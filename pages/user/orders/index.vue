<script setup>

</script>



<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">


        <v-container class="mt-5">
            <v-row>
                <v-col cols="12" lg="10" class="mx-auto">
                    <v-card elevation="0" rounded="pill" class="tabs-wrap custom-elevation overflow-auto d-flex align-center justify-space-evenly ga-2 pa-2">
                        <v-btn :width="$vuetify.display.mobile ? '': '100px' " :size="$vuetify.display.mobile ? 'small' : 'default'" rounded="pill" color="primary" class="text-white"> Tab Btn </v-btn>
                        <v-btn :width="$vuetify.display.mobile ? '': '100px' " :size="$vuetify.display.mobile ? 'small' : 'default'" rounded="pill" color="primary" class="text-white"> Tab Btn </v-btn>
                        <v-btn :width="$vuetify.display.mobile ? '': '100px' " :size="$vuetify.display.mobile ? 'small' : 'default'" rounded="pill" color="primary" class="text-white"> Tab Btn </v-btn>
                        <v-btn :width="$vuetify.display.mobile ? '': '100px' " :size="$vuetify.display.mobile ? 'small' : 'default'" rounded="pill" color="primary" class="text-white"> Tab Btn </v-btn>
                        <v-btn :width="$vuetify.display.mobile ? '': '100px' " :size="$vuetify.display.mobile ? 'small' : 'default'" rounded="pill" color="primary" class="text-white"> Tab Btn </v-btn>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>


    </v-sheet>
</template>



<style lang="scss" scoped>
.custom-elevation {
    box-shadow: 0 2px 5px #00000021 !important;
}
</style>