<template>
    <v-sheet class="py-16">
        <v-container>
            <ProviderOrdersCardsDirectRequestCard v-if="userBidsOfDirectRequest" :availableProvider="item"  v-for="item in userBidsOfDirectRequest" />
        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">

import type { Provider } from '~/interfaces/user/orders/directOrderBids';
import type { ResponseData } from '~/interfaces/response/response.interface';

 const userBidsOfDirectRequest = ref<Provider[]>([])

const route = useRoute();
const shared=useSharedStore();
const loading=ref(false);
// route.params.child_id.toString()
// route.params.parent_id.toString()

const fetchUserBidsOfDirectRequest = () => {
    useAppFetch<ResponseData<Provider>>().eventGetUserServiceProviders(route.params.parent_id.toString()).then((response) => {
        userBidsOfDirectRequest.value = response.data
    })
    .catch((error)=>{
    shared.SET_ERROR(error);

    })
}



onMounted(()=>{
    fetchUserBidsOfDirectRequest();
})

</script>

<style scoped>

</style>