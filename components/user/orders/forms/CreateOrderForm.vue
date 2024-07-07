<script setup lang="ts">
import type { OrderOptionsResponse } from '~/interfaces/user/orders/orderOptions.interface';


// location
// number
// select
// text
// multicheckbox
// datetime
// multiselect

const sharedStore = useSharedStore();

const orderOption = ref<OrderOptionsResponse | null>(null);
const loading = ref(false);

const fetchOrderOptions = () => {
    loading.value = true;
    useAppFetch<OrderOptionsResponse>()
        .eventGetOrderOptions('60')
        .then((response) => {
            
            orderOption.value = response;
        })
        .catch((error) => {
            sharedStore.SET_ERROR(error);
        })
        .finally(() => {
            loading.value = false;
        });
};


onMounted(() => {
    fetchOrderOptions();
})


</script>



<template>
    <div>

    </div>
</template>



<style scoped></style>