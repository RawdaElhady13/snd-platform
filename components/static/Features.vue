<script setup>
import { heros } from "~/core/manager/AssetsManager";
import { icons } from "~/core/manager/AssetsManager";


const serviceCard = ref({
    1: {

        photo: heros.hero_2,
        title: 'قياده',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']

    },
    2: {
        photo: heros.hero_3,
        title: 'تكنولوجيا',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']
    },
    3: {
        photo: heros.hero_4,
        title: 'حلول',
        listItem:
            ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
                "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
                'Path to Success: Set on a path to academic and professional success with our support.']
    },

})
</script>


<template>
    <v-sheet color="transparent" class="services py-16">
        <v-container>
            <div class="position-relative mb-16 font-weight-bolder text-md-h5 h6 text-center mx-5">
               <BaseTitleSection first="Trio" second="Features"/>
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
            <v-row>
                <v-col cols="12" md="4" class="feature-card-item" v-for="(item, index) in serviceCard " :key="index">
                    <v-card   color="secondary" class=" custom-shadow mx-auto d-flex flex-column flex-sm-row  flex-md-column" rounded="lg" width="100%">
                        <v-sheet width="100%" height="275px" class="w-sm-100 wrap">

                            <v-img width="100%" height="100%"  :src="item.photo" cover position="top"></v-img>
                        </v-sheet>

                        <div class="content-wrap px-5 pb-5">

                            <h5
                                class=" text-center text-sm-start text-md-center  text-primary text-h5 my-3 font-weight-bold ">
                                {{ item.title }}
                            </h5>
                            <p v-for="(item, index ) in item.listItem" :key="index" class="mb-3 font-weight-medium">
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

.custom-shadow{
    box-shadow: 1px 1px 5px #00000015 ;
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