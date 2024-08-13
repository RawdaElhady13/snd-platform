import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";
import { useAuthStore } from "~/stores/auth";


export default defineNuxtRouteMiddleware(async (to, from) => {



    // skip middleware on server

    if (process.server) return;
    // skip middleware on client side entirely
    // if (process.client) return

    const localePath = useLocalePath();
    const makeOrderStore = useMakeOrderStore();
    const { latestSubmitOrder, selectedChildService, orderFormData } = storeToRefs(makeOrderStore)
    const { fetchOrderOptions } = useMakeOrderStore()

    const route = useRoute()


    const fetchOrderDetails = async () => {
        await useAppFetch<ResponseWithValue<UserOrder>>()
            .eventGetUserOrder(from.params.id.toString())
            .then((response) => {
                console.log(response.data.options);
                latestSubmitOrder.value = response.data
                //@ts-ignore
                selectedChildService.value = response.data.service
                fetchOrderOptions()
                .then(() => {

                    const ar: string[] = []
                    let storedIndex = 0;
                    let isIndexSet = false;
                    response.data.options.forEach((item, index) => {

                        if (item.type === 'image' || item.type === 'multi_image') {

                            if (!isIndexSet) {
                                isIndexSet = true;
                                storedIndex = index;
                            }

                            ar.push(item.native_value);

                            orderFormData.value[storedIndex].value = [...ar]
                            
                        } else {
                            
                            orderFormData.value[index].value = item.native_value
                        }
                    })

                })

            });
    };

    await fetchOrderDetails()



    if (!latestSubmitOrder.value) return

    if (latestSubmitOrder.value.status == 'saved' || latestSubmitOrder.value.status == 'canceled') {
        
    }else{
        return navigateTo(localePath(RoutesManager.orders));
    }

        
       


});