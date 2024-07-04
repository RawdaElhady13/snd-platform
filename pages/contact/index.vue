<script setup lang="ts">
import type { MapAddress } from '~/interfaces/shared/shared.interface';


const locationFrom = ref<MapAddress | null>(null)
const locationTo = ref<MapAddress | null>(null)

</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
        <v-container>
            <BaseFormsLocationTextField v-model="locationFrom" label="Location (From)" placeholder="enter your location" />
            <BaseFormsLocationTextField v-model="locationTo" label="Location (To)" placeholder="enter your location" />
        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped></style>