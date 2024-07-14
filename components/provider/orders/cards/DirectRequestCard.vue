<script setup lang="ts">
<<<<<<< HEAD
import type { Provider } from "~/interfaces/user/orders/directOrderBids";
import type { orderBids } from "~/interfaces/user/orders/orderBids.interface";
import { brand } from '~/core/manager/AssetsManager';
=======
import type { Provider } from "~/interfaces/user/orders/orderBids.interface";
import { brand } from '~/core/manager/AssetsManager'


const makeOrderStore = useMakeOrderStore();
const { orderSelectedProvider } =  storeToRefs(makeOrderStore);
>>>>>>> e97315cd8448c8989a03a8eb23d49b04c0253fc9

const props = defineProps<{
    availableProvider: Provider
}>()



<<<<<<< HEAD


const handleProviderRequest=()=>{
   
=======
const emit = defineEmits(['provider-request'])


const handleProviderRequest = () => {
    orderSelectedProvider.value = props.availableProvider;
    // replaceTo()
>>>>>>> e97315cd8448c8989a03a8eb23d49b04c0253fc9
}


</script>



<template>
    <v-container>
        <div class="d-flex  justify-space-between align-center"
            :class="$vuetify.display.smAndDown ? 'flex-column ga-4' : ''">
            <div class="d-flex ga-6 " :class="$vuetify.display.smAndDown ? 'flex-column align-center' : ''">
<<<<<<< HEAD
                <v-avatar  rounded="lg" size="70" class="half-shadow">
                    <v-img :lazy-src=" brand.avatar" :src="availableProvider.avatar_path ||''"></v-img>
                  
                </v-avatar>
                <v-sheet width="200px" class="d-flex flex-column justify-center">
                    <p class="text-md-h6 h6 font-weight-bold">{{ availableProvider.name }}</p>
                    <p class="text-primary">{{ availableProvider?.company_name }}</p>
                </v-sheet>
            </div>
            <div class="d-flex flex-column align-center ga-2">
                <!-- <p class="text-primary font-weight-bold text-md-h5 h6 text-center">{{ availableProvider.price }}</p> -->
=======
                <v-avatar rounded="lg" size="70" class="half-shadow">
                    <v-img :lazy-src="brand.avatar" :src="availableProvider.avatar_path"></v-img>
                </v-avatar>
                <v-sheet width="200px" class="d-flex flex-column justify-center">
                    <p class="text-md-h6 h6 font-weight-bold">{{ availableProvider.name }}</p>
                    <p class="text-primary">{{ availableProvider.company_name }}</p>
                </v-sheet>
            </div>
            <div class="d-flex flex-column align-center ga-2">
                <!-- <p class="text-primary font-weight-bold text-md-h5 h6 text-center">{{ availableProvider..price }}</p> -->
>>>>>>> e97315cd8448c8989a03a8eb23d49b04c0253fc9
                <!-- <span  class="mdi mdi-star text-primary "></span> -->
                <v-rating size="25" active-color="primary" readonly empty-icon="mdi-star" color="blue-grey-lighten-5"
                    v-model="availableProvider.avg_rate"></v-rating>
                <!-- <template v-for="index in 5">
                    <v-icon v-if="index <= userRate" color="primary"> mdi-star </v-icon>
                    <v-icon color="blue-grey-lighten-5" v-else> mdi-star </v-icon>
                </template> -->
            </div>
            <div class="d-flex ga-4">

                <v-btn @click="handleProviderRequest" width="110" height="45" rounded="lg" color="primary"
                    class="text-surface">Request</v-btn>
            </div>
        </div>
    </v-container>

</template>



<style lang="scss"></style>