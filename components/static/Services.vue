<script setup>
import { heros } from "~/core/manager/AssetsManager";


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
          <div class="mb-16 font-weight-bolder text-h4 text-center mx-5">
                <h1 class="mb-5">من اجل تواصلك معنا </h1>
                <p>من اجل تواصلك معنا</p>
            </div>
                    <v-row>
                        <v-col cols="12" md="4" class="feature-card-item" v-for="(item, index) in serviceCard "
                            :key="index">
                            <v-card class="mx-auto" max-width="370" rounded="lg" width="100%">
                                <v-img width="100%" height="260px" :src="item.photo" cover position="top" ></v-img>

                                <v-card-title class=" text-center text-primary text-h5 mt-2 font-weight-bold ">
                                    {{ item.title }}
                                </v-card-title>

                                <v-card-text>
                                    <v-list  >
                                        <v-list-item  v-for="(item, index ) in item.listItem" :key="index">
                                            {{ item }}
                                        </v-list-item>
                                    </v-list>
                                </v-card-text>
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

//     }

 </style>