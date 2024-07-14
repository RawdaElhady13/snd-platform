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
        </v-container>
    </v-sheet>
</template>



<style scoped></style>