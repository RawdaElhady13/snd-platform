<script setup>
import { BaseTitleSection } from "~/components/base/TitleSection.vue";
import { heros } from "~/core/manager/AssetsManager";
import { icons } from "~/core/manager/AssetsManager";


const serviceCard = ref({
    1: {

        photo: heros.hero_7,
        title: 'قياده',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']

    },
    2: {
        photo: heros.hero_8,
        title: 'تكنولوجيا',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']
    },
    3: {
        photo: heros.hero_9,
        title: 'حلول',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']
    },

})
</script>


<template>
    <v-sheet class="services py-16">
        <v-container>
            <div class="position-relative mb-16 font-weight-bolder text-md-h5 h6 text-center mx-5">
                <!-- <BaseTitleSection :first="Trio" :second="Features"/> -->
                <v-row>
                    <v-col cols="12" md="6" class="mx-auto">
                        <p class=" text-md-body-1 text-body-2">Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                            Numquam,
                            fuga. Commodi veritatis sequi
                        </p>
                    </v-col>
                </v-row>
            </div>
            <v-row>
                <v-col cols="12" md="4" class="feature-card-item" v-for="(item, index) in serviceCard " :key="index">
                    <v-card class="mx-auto d-flex flex-column flex-sm-row  flex-lg-column" rounded="lg" width="100%">
                        <v-sheet width="100%" class="w-sm-100  h-md-100 wrap">

                            <v-img width="100%" height="100%"  :src="item.photo" cover position="top"></v-img>
                        </v-sheet>

                        <div class="content-wrap pa-5">

                            <h5
                                class=" text-md-center text-sm-start text-lg-center text-primary text-h5 mt-2 font-weight-bold ">
                                {{ item.title }}
                            </h5>
                            <p v-for="(item, index ) in item.listItem" :key="index" class="mb-3">
                                {{ item }}
                            </p>

                        </div>
                    </v-card>
                </v-col>

            </v-row>

        </v-container>
    </v-sheet>
</template>


<style scoped lang=scss>



// .feature-card-item {
//     margin-top: 0;
//     margin-bottom: 10px;

//     &:nth-of-type(2) {

//         @include media-breakpoint-up(md) {
//             margin-top: 100px;
//         }
//     }

//     &:nth-of-type(3) {

//         @include media-breakpoint-up(md) {
//             margin-top: 200px;
//         }

   </style>