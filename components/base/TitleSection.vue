<template>
    <div>
        <div class="position-relative mb-16 font-weight-bolder text-md-h5 h6 text-center mx-5">
            <h1 class="mb-5 head-text">TRIO Features </h1>
            <v-row>

                <v-col cols="12" md="6" class="mx-auto">
                    <p class=" text-md-body-1 text-body-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                        Numquam,
                        fuga. Commodi veritatis sequi
                    </p>
                </v-col>
            </v-row>
            <img class="head-logo-left" :src="icons.iconTrioLogo" alt="">
            <img class="head-logo-right" :src="icons.iconTrioLogo" alt="">
        </div>
    </div>
</template>

<script setup lang="ts">
import { icons } from "~/core/manager/AssetsManager";

const props = defineProps(['first', 'second'])

</script>

<style scoped>
.head-text {
    box-shadow: 0 0 0 1 black !important;
}

.head-logo-left {
    width: 45px;
    height: 45px;
    position: absolute;
    top: -55px;
    left: 45px;
    transform: rotate(60deg);
    object-fit: contain;
}

.head-logo-right {
    width: 45px;
    height: 45px;
    position: absolute;
    top: 45px;
    right: -35px;
    transform: rotate(123deg);
    -o-object-fit: contain;
    object-fit: contain;
}


@include media-breakpoint-up(xs) {
    .head-logo-left {
        width: 25px;
        height: 25px;
        left: -20px;

    }

    .head-logo-right {
        width: 25px;
        height: 25px;
        right: -30px;


    }

}

@include media-breakpoint-up(md) {
    .head-logo-left {
        width: 45px;
        height: 45px;
        left: 45px;

    }

    .head-logo-right {
        width: 45px;
        height: 45px;

    }

}
</style>