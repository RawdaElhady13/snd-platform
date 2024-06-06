<script setup>
import { bg } from "~/core/manager/AssetsManager";
import {icons} from "~/core/manager/AssetsManager";

const shippngFeature=ref({
    1:{text:'Tracking' },
    2:{text:'Approve of deliver'},
    3:{text:'Target price request'}
})
</script>


<template>
    <v-sheet color="transparent" class="shipping-feature py-16">
        <v-container>
            <v-card :image="bg.bg_9" width="100%" height="70vw" class="d-flex flex-column align-center justify-center">

                <div class="text-surface mb-16">
                    <h1 class="text-h2 font-weight-bold">مميزات التوصيل لدينا</h1>
                </div>
                <v-card class="d-flex flex-column align-center py-10 " width="25%" height="15vw" >
                    <div class="text-end">
                        <p  class="mb-5 ">Tracking</p>
                        <p class="mb-5 ">Approve of deliver</p>
                        <p class="mb-5 ">Contract</p>
                        <p class="mb-5">Target price request</p>
                    </div>
                        <v-btn width="70%" color="black" prepend-icon="mdi-arrow-right">شاهد جميع الخدمات</v-btn>
                  
                    

                </v-card>

            </v-card>


        </v-container>
    </v-sheet>


</template>


<style lang=scss scoped></style>
