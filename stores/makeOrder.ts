/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import type { Provider } from "~/interfaces/user/orders/order.interface";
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
    const orderOptions = ref<OrderOptionsResponse | null>(null);
    const orderSelectedProvider = ref<Provider | null>(null);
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

            const fd = new FormData();

            if (orderSelectedProvider.value) {
                fd.append('provider_id', orderSelectedProvider.value.id.toString());
            }
            fd.append('service_id', orderService.value.id.toString());

            const ids = Object.keys(orderFormData.value)
            const values = Object.values(orderFormData.value)

            for (const i in values) {

                fd.append(`service_options[${i}][option_id]`, ids[i])
                fd.append(`service_options[${i}][native_value]`, JSON.stringify(values[i]))
            }



            await useAppFetch().eventMakeOrder(fd)
                .then(response => {

                })
                .catch(error => {
                    sharedStore.SET_ERROR(error);
                })
    }
    return {
        orderFormData,
        orderService,
        orderOptions,
        orderSelectedProvider,
        fetchOrderService,
        fetchOrderOptions,
        submitMakeOrder,
    };
});