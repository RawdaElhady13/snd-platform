<script setup>
import { icons } from '~/core/manager/AssetsManager'
import { bg } from '~/core/manager/AssetsManager'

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
</script>

<template>

    <v-sheet class="client-statistics-section py-16">
        <v-container class="position-relative text-center ">
            <h1 class="text-h3 text-md-h1 text-surface font-weight-bold spacer mt-5 pt-10">
                مئات العملاء يثقون بنا
            </h1>
            <v-btn class="text-surface spacer " rounded="lg" color="primary" width="250" height="40">اكتشف الان</v-btn>

            <div class="stats-wrap spacer">
                <template v-for="(item, index) in info" :key="index">
                    <div class="px-16 pt-3 pb-7 d-flex flex-column align-center justify-center stats-item ">
                        <div class="mb-10">
                            <v-img :src="item.icon" width="70"></v-img>
                        </div>
                        <p class="text-h3 text-primary ">{{ item.recycleNum }}</p>
                        <p class="text-brand-color-text-muted">{{ item.text }}</p>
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

    &::before {
        content: '';
        width: 100%;
        height: 600px;
        background: url('@/assets/img/bg/bg-7.png') no-repeat center center;
        background-size:cover;
        position: absolute;
        left: 0;
        top: 0; 
    }

    .stats-wrap {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content:center;
    }
    .stats-item {
        width: 100%;
        background: url('@/assets/img/bg/bg-6.png') center no-repeat;
        background-size: contain;
     
    }
    .spacer{
        margin-bottom: 100px;
    }
   
}
</style>