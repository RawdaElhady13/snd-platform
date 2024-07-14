<<<<<<< HEAD
<template>
    <v-sheet class="py-16">
        <v-container>
            <ProviderOrdersCardsDirectRequestCard v-if="userBidsOfDirectRequest" :availableProvider="item"  v-for="item in userBidsOfDirectRequest" />
=======
<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Provider } from '~/interfaces/user/orders/orderBids.interface';



const loading = ref(false);
const sharedStore = useSharedStore();

const providers = ref<Provider[]>([])
const route = useRoute();

const fetchProviders = () => {
  loading.value = true;
  useAppFetch<ResponseData<Provider>>()
    .eventGetUserServiceProviders(route.params.child_id.toString())
    .then((response) => {
        
        providers.value = response.data
    })
    .catch((error) => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};


onMounted(() => {
    fetchProviders();
})
</script>



<template>
    <v-sheet class="py-16">
        <v-container>
            <ProviderOrdersCardsDirectRequestCard :available-provider="item" v-for="item in providers" />
>>>>>>> e97315cd8448c8989a03a8eb23d49b04c0253fc9
        </v-container>
    </v-sheet>
</template>


<<<<<<< HEAD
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
=======
>>>>>>> e97315cd8448c8989a03a8eb23d49b04c0253fc9

<style scoped>

</style>