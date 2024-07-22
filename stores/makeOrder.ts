/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import RoutesManager from "~/core/manager/RoutesManager";
import type {
  ResponseData,
  ResponseWithValue,
} from "~/interfaces/response/response.interface";
import type { MakeOrderFormDataItem, UserOrder } from "~/interfaces/user/orders/order.interface";
import type { Provider } from "~/interfaces/user/orders/orderBids.interface";
import type { OrderOptionsResponse } from "~/interfaces/user/orders/orderOptions.interface";
import type {
  UserServicesList,
  Parent,
} from "~/interfaces/user/services-list/servicesList.interface";

export const useMakeOrderStore = defineStore("makeOrder", () => {
  /*##########[ DEFINES ]##########*/
  const route = useRoute();
  const router = useRouter();
  const sharedStore = useSharedStore();
  /*##########[ STATE ]##########*/
  const orderFormData = ref< MakeOrderFormDataItem[]>([]);
  const orderType = ref('')
  const selectedParentService = ref<Parent | null>(null);
  const selectedChildService = ref<UserServicesList | null>(null);
  const orderOptions = ref<OrderOptionsResponse | null>(null);
  const orderSelectedProvider = ref<Provider | null>(null);
  const isOrderCompletedSuccessfully = ref(false);
  const targetPrice = ref(null);
  const submitLoading = ref(false);
  const optionsLoading = ref(false);
  const latestSubmitOrder = ref<UserOrder | null>(null);
  const invalidInputs = ref<number[]>([]);
  const isDirectOrderAccepted = ref(false);
  const isDirectOrderRejected = ref(false);
  /*##########[ COMPUTED ]##########*/
  /*##########[ ACTIONS ]##########*/

  const orderValidate = () => {
    // if return true form is valid
    // if return false form is invalid

    if (!orderOptions.value) return false;

    orderOptions.value.data.forEach((item) => {


      if (!item.is_required) return;

      if (!!!orderFormData.value[item.id] && !invalidInputs.value.includes(item.id)) {
        invalidInputs.value.push(item.id);
      }
      if (!!orderFormData.value[item.id] && invalidInputs.value.includes(item.id)) {
        invalidInputs.value.splice(invalidInputs.value.indexOf(item.id), 1);
      }

        
    });

    if (!!invalidInputs.value.length) return false;

    return true;
  };

  const resetMakeOrderFormData = () => {
    orderFormData.value = [];
    orderSelectedProvider.value = null;
    targetPrice.value = null;
    latestSubmitOrder.value = null;
    invalidInputs.value = [];
  };

  const fetchOrderOptions = async () => {
    if (!selectedChildService.value) return;
    optionsLoading.value = true;
    await useAppFetch<OrderOptionsResponse>()
      .eventGetOrderOptions(selectedChildService.value.id.toString())
      .then((response) => {
        orderOptions.value = response;
        orderFormData.value = [];
        orderOptions.value.data.forEach((item) => {
          const x: MakeOrderFormDataItem = {
            id: item.id,
            native_value: null,
            type: item.type
          }
          orderFormData.value.push(x);
        });
      })
      .catch((error) => {
        sharedStore.SET_ERROR(error);
      })
      .finally(() => {
        optionsLoading.value = false;
      });
  };

  const saveOrder = async () => {
    if (!selectedChildService.value) return;
    submitLoading.value = true;
    const fd = new FormData();

    if (orderSelectedProvider.value) {
      fd.append("provider_id", orderSelectedProvider.value.id.toString());
    }
    if (targetPrice.value) {
      fd.append("target_price", targetPrice.value);
    }
    fd.append("service_id", selectedChildService.value.id.toString());

    const ids = Object.keys(orderFormData.value);
    const values = Object.values(orderFormData.value);

    for (const i in values) {
      if (values[i]) {
        fd.append(`service_options[${i}][option_id]`, ids[i]);

        if (Array.isArray(values[i])) {
          values[i].forEach((item, index) => {
            console.log(item.id);

            fd.append(
              `service_options[${i}][option_values][${index}][option_value_id]`,
              item.id
            );
          });
        } else {
          if (typeof values[i] === "object") {
            fd.append(
              `service_options[${i}][native_value]`,
              JSON.stringify(values[i])
            );
          } else {
            fd.append(`service_options[${i}][native_value]`, values[i]);
          }
        }
      }
    }

    await useAppFetch<ResponseWithValue<UserOrder>>()
      .eventSaveOrder(fd)
      .then((response) => {
        isOrderCompletedSuccessfully.value = true;
        latestSubmitOrder.value = response.data;
      })
      .catch((error) => {
        isOrderCompletedSuccessfully.value = false;
        sharedStore.SET_ERROR(error);
      })
      .finally(() => {
        submitLoading.value = false;
      });
  };

  const submitMakeOrder = async () => {
    if (!selectedChildService.value) return;

    submitLoading.value = true;
    const fd = new FormData();


    if (orderType.value === 'direct') {
      
      if (!orderSelectedProvider.value) return;
      
      fd.append("provider_id", orderSelectedProvider.value.id.toString());
    }

    if (orderType.value === 'target-price') {
      
      if (!targetPrice.value) return;
      
      fd.append("target_price", targetPrice.value);
    }
    
    fd.append("service_id", selectedChildService.value.id.toString());

    // const ids = Object.keys(orderFormData.value);
    // const values = Object.values(orderFormData.value);

    for (const i in orderFormData.value) {
      if (orderFormData.value[i].native_value) {
        fd.append(`service_options[${i}][option_id]`, orderFormData.value[i].id.toString());

        if (Array.isArray(orderFormData.value[i].native_value)) {
          orderFormData.value[i].native_value.forEach((item, index) => {
            console.log(item.id);

            fd.append(
              `service_options[${i}][option_values][${index}][option_value_id]`,
              item.id
            );
          });
        } else {
          if (typeof orderFormData.value[i].native_value === "object") {
            fd.append(
              `service_options[${i}][native_value]`,
              JSON.stringify(orderFormData.value[i].native_value)
            );
          } else {
            fd.append(`service_options[${i}][native_value]`, orderFormData.value[i].native_value);
          }
        }
      }
    }

    isOrderCompletedSuccessfully.value = false;
    await useAppFetch<ResponseWithValue<UserOrder>>()
      .eventMakeOrder(fd)
      .then((response) => {
        isOrderCompletedSuccessfully.value = true;
        latestSubmitOrder.value = response.data;


        if (orderType.value === 'direct') {

          if (isDirectOrderRejected) return;
          resetMakeOrderFormData();
        }
        if (orderType.value === 'bid') {
          resetMakeOrderFormData();
        }
        if (orderType.value === 'target-price') {
          resetMakeOrderFormData();
        }
      })
      .catch((error) => {
        isOrderCompletedSuccessfully.value = false;
        sharedStore.SET_ERROR(error);
      })
      .finally(() => {
        submitLoading.value = false;
      });
  };
  return {
    orderFormData,
    selectedChildService,
    selectedParentService,
    orderOptions,
    orderType,
    orderSelectedProvider,
    isOrderCompletedSuccessfully,
    isDirectOrderAccepted,
    isDirectOrderRejected,
    targetPrice,
    submitLoading,
    invalidInputs,
    latestSubmitOrder,
    optionsLoading,
    fetchOrderOptions,
    submitMakeOrder,
    saveOrder,
    orderValidate,
    resetMakeOrderFormData,
  };
});
