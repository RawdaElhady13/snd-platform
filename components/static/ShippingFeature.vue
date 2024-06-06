<script setup>
import { bg } from "~/core/manager/AssetsManager";
import {icons} from "~/core/manager/AssetsManager";

const shippngFeature=ref({
    1:{text:'Tracking' ,icon:icons.icon_7 },
    2:{text:'Approve of deliver',icon:icons.icon_7},
    3:{text:'Target price request',icon:icons.icon_7}
})
</script>


<template>
    <v-sheet color="transparent" class="shipping-feature py-16">
        <v-container>
            <v-card :image="bg.bg_9" width="100%" height="70vw" class="d-flex flex-column align-center justify-center">

                <div class="text-surface mb-16">
                    <h1 class="text-h2 font-weight-bold">مميزات التوصيل لدينا</h1>
                </div>
                <v-card class="py-10 d-flex flex-column align-end justify-center" width="30%" height="20vw" >
                    <div class="d-flex align-center  mb-5 "  v-for="item in shippngFeature">
                        <p  >{{item.text}}</p>
                         <img  :src="item.icon" width="5%" height="30%" alt="">
                    </div>
                     
                    
                    <v-btn width="70%" color="black" prepend-icon="mdi-arrow-right">شاهد جميع الخدمات</v-btn>
                </v-card>
            
                  
            </v-card>


        </v-container>
    </v-sheet>


</template>


<style lang=scss scoped></style>
