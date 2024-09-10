<template>
    <v-sheet class="provider-orders py-16">
<v-card v-for="item in orderList">
    <p>{{ item.accepted_currency }}</p>
    <p>{{ item.bids_count }}</p>

</v-card>
    </v-sheet>
</template>

<script setup lang="ts">
import type { ProviderOrder } from '~/interfaces/provider/orders/order.interface';
import type { ResponseData } from '~/interfaces/response/response.interface';
const route = useRoute()
const orderList = ref<ProviderOrder[]>([])
const fetchOrder =async () => {
   await useAppFetch<ResponseData<ProviderOrder>>().eventGetOrder(route.params.status.toString()).then((response) => {
        orderList.value = response.data
    })
}
onMounted(()=>{
    fetchOrder()
})
</script>

<style scoped></style>