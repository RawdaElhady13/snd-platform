<script setup>
import { icons } from '~/core/manager/AssetsManager'
import { bg } from '~/core/manager/AssetsManager'


const display = useDisplay();

const heightHandler = (screen) => {

    console.log(screen)
}


const info = ref({
    1: {
        icon: icons.icon_1,
        recycleNum: 14,
        text: 'نحن نعمل لخدمتك هنا'
    },
    2: {
        icon: icons.icon_3,
        recycleNum: '14k',
        text: 'نحن نعمل لخدمتك هنا'
    },
    3: {
        icon: icons.icon_5,
        recycleNum: '768k',
        text: 'نحن نعمل لخدمتك هنا'
    }
})

watch(display.name, (newValue) => {

    heightHandler(newValue)

}, {deep: true})


</script>

<template>


    <v-sheet class="client-statistics-section pt-16">
        <div class="box-bg"></div>
        <v-container class="position-relative text-center ">
            <h1 :class="$vuetify.display.name" class="section-title spacer-between text-h3 text-md-h2 text-lg-h1 text-surface font-weight-bold">
                مئات العملاء يثقون بنا
            </h1>

            <div class="spacer-between d-flex align-center justify-center">
                <BaseGradientBtn v-if="$vuetify.locale.isRtl" color="primary" width="220px" height="48px" class="text-surface font-weight-bold"
                    rounded="lg">
                    اكتشف الان
                </BaseGradientBtn>
                <BaseGradientBtn v-else color="primary" width="220px" height="48px" class="text-surface font-weight-bold"
                rounded="lg">
                Explore now
                </BaseGradientBtn>
            </div>

            
            <!-- <v-card color="secondary" class="pa-16"></v-card> -->

            <div class="stats-wrap">
                <template v-for="item in info">
                    <div class="stats-item " >
                        <div class="position-relative">
                            <v-img :src="item.icon" class="icon-img"></v-img>
                        </div>
                        <p class="stats-counter position-relative font-weight-bold text-primary ">{{ item.recycleNum }}</p>
                        <p class="stats-description position-relative font-weight-medium text-brand-color-text-muted">{{
                            item.text }}</p>
                    </div>
                </template>
            </div>
        </v-container>
    </v-sheet>
</template>




<style lang=scss scoped>
.client-statistics-section {
    width: 100%;
    position: relative;
    padding-bottom: 25px;

    @include media-breakpoint-up(sm) {
        margin-bottom: 30px;
    }
    @include media-breakpoint-up(md) {
        margin-bottom: 50px;
    }

    .box-bg {
        width: 100%;
        height: 400px;
        background: url('@/assets/img/bg/bg-7.png') no-repeat top;
        background-size: cover;
        position: absolute;
        left: 0;
        top: 0;

        @include media-breakpoint-up(sm) {
            height: 475px;
        }
        @include media-breakpoint-up(md) {
            height: 500px;
        }

        @include media-breakpoint-up(lg) {
            height: 525px;
        }

        @include media-breakpoint-up(xl) {
            height: 675px;
        }
    }


    .section-title {
        @include media-breakpoint-up(sm) {
            padding-top: 50px;
        }

        @include media-breakpoint-up(md) {
            padding-top: 50px;
        }

        @include media-breakpoint-up(lg) {
            padding-top: 50px;
        }

        @include media-breakpoint-up(xl) {
            padding-top: 125px;
        }
    }


    .spacer-between {
        margin-bottom: 60px;

        @include media-breakpoint-up(sm) {
            margin-bottom: 80px;
        }

        @include media-breakpoint-up(xl) {
            margin-bottom: 100px;
        }
    }



    .stats-wrap {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        // gap: 2rem;
        padding: 0;

        // @include media-breakpoint-up(xl) {
        //     padding: 0 125px;
        // }
        // @include media-breakpoint-up(xxl) {
        //     padding: 0 135px;
        // }

        .stats-item {
            width: 30%;
            height: 95px;
            display: flex;
            flex-direction: column;
            align-items: center;

            // height: 200px;
            // background: url('@/assets/img/bg/bg-6.png') center no-repeat;
            // background-size: contain;
            position: relative;
            padding: 3% 2% 5%;

            .icon-img {
                width: 20px;
                height: 20px;
                object-fit: contain;
                margin-bottom: 7px;
            }

            .stats-counter {
                margin-bottom: 3px;
            }

            .stats-description {
                font-size: 7px;
            }



            @include media-breakpoint-up(sm) {
                height: 150px;
                padding: 1% 2% 5%;

                .icon-img {
                    width: 40px;
                    height: 40px;
                    object-fit: contain;
                    margin-bottom: 7px;
                }

                .stats-counter {
                    font-size: 28px;
                    margin-bottom: 3px;
                }

                .stats-description {
                    font-size: 14px;
                }
            }

            @include media-breakpoint-up(md) {
                width: 30%;
                height: 195px;
                padding: 1% 2% 5%;

                .icon-img {
                    width: 55px;
                    height: 55px;
                    object-fit: contain;
                    margin-bottom: 7px;
                }

                .stats-counter {
                    font-size: 36px;
                    margin-bottom: 3px;
                }

                .stats-description {
                    font-size: 14px;
                }
            }

            @include media-breakpoint-up(xl) {
                width: 30%;
                height: 225px;
                padding: 1% 2% 5%;

                .icon-img {
                    width: 60px;
                    height: 60px;
                    object-fit: contain;
                    margin-bottom: 16px;
                }

                .stats-counter {
                    font-size: 46px;
                    margin-bottom: 3px;
                }

                .stats-description {
                    font-size: 18px;
                }
            }
            @include media-breakpoint-up(xxl) {
                width: 30%;
                height: 260px;
                padding: 1% 2% 5%;

                .icon-img {
                    width: 70px;
                    height: 70px;
                    object-fit: contain;
                    margin-bottom: 16px;
                }

                .stats-counter {
                    font-size: 56px;
                    margin-bottom: 3px;
                }

                .stats-description {
                    font-size: 20px;
                }
            }




            &::before {
                content: '';
                width: 100%;
                height: 100%;
                background: url('@/assets/img/bg/bg-6.png') center no-repeat;
                background-size: contain;
                position: absolute;
                left: 50%;
                top: -2%;
                transform: translateX(-50%);
            }





        }
    }

}
</style>