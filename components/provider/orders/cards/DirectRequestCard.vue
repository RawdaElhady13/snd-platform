<script setup lang="ts">
import type { orderBids } from "~/interfaces/user/orders/orderBids.interface";

const props = defineProps<{
    availableProvider: orderBids
}>()



const emit=defineEmits(['provider-request'])


const handleProviderRequest=()=>{
    emit('provider-request')
}


</script>



<template>
    <v-container>
        <div class="d-flex  justify-space-between align-center"
            :class="$vuetify.display.smAndDown ? 'flex-column ga-4' : ''">
            <div class="d-flex ga-6 " :class="$vuetify.display.smAndDown ? 'flex-column align-center' : ''">
                <v-avatar :image="availableProvider.provider.avatar_path" rounded="lg" size="70" class="half-shadow">
                </v-avatar>
                <v-sheet width="200px" class="d-flex flex-column justify-center">
                    <p class="text-md-h6 h6 font-weight-bold">{{ availableProvider.provider.name }}</p>
                    <p class="text-primary">{{ availableProvider.provider.company_name }}</p>
                </v-sheet>
            </div>
            <div class="d-flex flex-column align-center ga-2">
                <p class="text-primary font-weight-bold text-md-h5 h6 text-center">{{ availableProvider.price }}</p>
                <!-- <span  class="mdi mdi-star text-primary "></span> -->
                <v-rating size="25" active-color="primary" readonly empty-icon="mdi-star" color="blue-grey-lighten-5"
                    v-model="availableProvider.provider.avg_rate"></v-rating>
                <!-- <template v-for="index in 5">
                    <v-icon v-if="index <= userRate" color="primary"> mdi-star </v-icon>
                    <v-icon color="blue-grey-lighten-5" v-else> mdi-star </v-icon>
                </template> -->
            </div>
            <div class="d-flex ga-4">

                <v-btn  @click="handleProviderRequest" width="110" height="45" rounded="lg" color="primary" class="text-surface">Request</v-btn>
            </div>
        </div>
    </v-container>

</template>



<style lang="scss"></style>