<template>
    <v-sheet>

<v-container>

 <ProviderOrdersCardsDirectRequestCard :availableProvider="item" v-for="item in userBidsOfDirectRequest"/>

</v-container>

    </v-sheet>
</template>

<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { orderBids } from '~/interfaces/user/orders/orderBids.interface';

const userBidsOfDirectRequest=ref<orderBids[] |null> (null)
const fetchProviderDataOfDirectRequest=(id:number)=>{
    useAppFetch<ResponseData<orderBids>>().eventGetUserOrderBids(id.toString()).then((response)=>{
         userBidsOfDirectRequest.value=response.data
    })
} 


</script>

<style lang="scss" scoped>

</style>