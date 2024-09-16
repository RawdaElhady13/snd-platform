<template>
    <v-sheet class="provider-orders py-16">
        <div v-for="item in orderList">


            <v-card  variant="outlined">
                <p>{{ item.accepted_currency }}</p>
                <p>{{ item.bids_count }}</p>
            
            </v-card>

        </div>
    </v-sheet>
</template>

<script setup lang="ts">
import type { ProviderOrder } from '~/interfaces/provider/orders/order.interface';
import type { ResponseData } from '~/interfaces/response/response.interface';
const route = useRoute()
const orderList = ref<ProviderOrder[]>([])
const fetchOrder =async () => {
    console.log('hh')
   await useAppFetch<ResponseData<ProviderOrder>>().provider.eventGetOrders(route.params.type.toString(),'all').then((response) => {
        orderList.value = response.data
    })
}
onMounted(()=>{
    fetchOrder()
})
</script>

<style scoped></style>