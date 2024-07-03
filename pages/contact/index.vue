<script setup lang="ts">
import type { MapAddress } from '~/interfaces/shared/shared.interface';


const location = ref<MapAddress | null>(null)



const setLocation  = (locationAddress: MapAddress) => {

    location.value = locationAddress;

    console.log(location.value)

}

</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
        <v-container>
            <BaseFormsLocationTextField @set-location="setLocation" />
        </v-container>
    </v-sheet>
</template>

<style lang="scss" scoped></style>