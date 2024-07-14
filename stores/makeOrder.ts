/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";
import type { Provider } from "~/interfaces/user/orders/orderBids.interface";
import type { OrderOptionsResponse } from "~/interfaces/user/orders/orderOptions.interface";
import type { UserServicesList } from "~/interfaces/user/services-list/servicesList.interface";





export const useMakeOrderStore = defineStore("makeOrder", () => {


    /*##########[ DEFINES ]##########*/
    const route = useRoute();
    const router = useRouter();
    const sharedStore = useSharedStore();
    /*##########[ STATE ]##########*/
    const orderFormData = ref<{ [key: string]: any }>({});
    const orderService = ref<UserServicesList | null>(null);
    const orderServiceParent = ref<UserServicesList | null>(null);
    const orderOptions = ref<OrderOptionsResponse | null>(null);
    const orderSelectedProvider = ref<Provider | null>(null);
    const isOrderCompletedSuccessfully = ref(false);
    const targetPrice = ref(null)
    const submitLoading = ref(false);
    const latestSubmitOrder = ref<UserOrder | null>(null)
    /*##########[ COMPUTED ]##########*/
    /*##########[ ACTIONS ]##########*/
    const fetchOrderService = async () => {
        await useAppFetch<ResponseWithValue<UserServicesList>>()
            .eventGetUserServiceShow(route.params.child_id.toString())
            .then((response) => {
                orderService.value = response.data;
            })
            .catch(error => {
                sharedStore.SET_ERROR(error);
            })
    };
    const fetchOrderServiceParent = async () => {
        await useAppFetch<ResponseWithValue<UserServicesList>>()
            .eventGetUserServiceShow(route.params.parent_id.toString())
            .then((response) => {
                orderServiceParent.value = response.data;
            })
            .catch(error => {
                sharedStore.SET_ERROR(error);
            })
    };
    const fetchOrderOptions = async () => {
        await useAppFetch<OrderOptionsResponse>()
            .eventGetOrderOptions(route.params.child_id.toString())
            .then((response) => {

                orderOptions.value = response;
                orderOptions.value.data.forEach((item) => {
                    orderFormData.value[item.id] = null;
                });
            })
            .catch(error => {
                sharedStore.SET_ERROR(error);
            })
    };
    const submitMakeOrder = async () => {

            if (!orderService.value) return;
            submitLoading.value = true;
            const fd = new FormData();

            if (orderSelectedProvider.value) {
                fd.append('provider_id', orderSelectedProvider.value.id.toString());
            }
            if (targetPrice.value) {
                fd.append('target_price', targetPrice.value);
            }
            fd.append('service_id', orderService.value.id.toString());

            const ids = Object.keys(orderFormData.value)
            const values = Object.values(orderFormData.value)

            for (const i in values) {

                fd.append(`service_options[${i}][option_id]`, ids[i])

                if (Array.isArray(values[i])) {

                    values[i].forEach((item, index) => {

                        console.log(item.id)

                        fd.append(`service_options[${i}][option_values][${index}][option_value_id]`, item.id)
                    })
                    
                } else {

                    if (typeof values[i] === 'object') {
                        
                        fd.append(`service_options[${i}][native_value]`, JSON.stringify(values[i]))
                    } else {

                        fd.append(`service_options[${i}][native_value]`, values[i])
                    }

                }
                
            }



            await useAppFetch<ResponseWithValue<UserOrder>>().eventMakeOrder(fd)
                .then(response => {
                    isOrderCompletedSuccessfully.value = true;
                    orderFormData.value = {};
                    latestSubmitOrder.value = response.data
                })
                .catch(error => {
                    isOrderCompletedSuccessfully.value = false;
                    sharedStore.SET_ERROR(error);
                })
                .finally(() => {
                    submitLoading.value = false;
                })
    }
    return {
        orderFormData,
        orderService,
        orderServiceParent,
        orderOptions,
        orderSelectedProvider,
        isOrderCompletedSuccessfully,
        targetPrice,
        submitLoading,
        latestSubmitOrder,
        fetchOrderService,
        fetchOrderServiceParent,
        fetchOrderOptions,
        submitMakeOrder,
    };
});