/*##########[ IMPORTS ]##########*/
import { defineStore } from "pinia";
import RoutesManager from "~/core/manager/RoutesManager";
import type {
  ResponseData,
  ResponseWithValue,
} from "~/interfaces/response/response.interface";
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
      if (item.is_required) {
        if (!!!orderFormData.value[item.id]) {
          if (!invalidInputs.value.includes(item.id)) {
            invalidInputs.value.push(item.id);
          }
        } else {
          invalidInputs.value.splice(invalidInputs.value.indexOf(item.id), 1);
        }
      }
    });

    if (!!invalidInputs.value.length) return false;

    return true;
  };

  const reset = () => {
    orderFormData.value = {};
    orderSelectedProvider.value = null;
    isOrderCompletedSuccessfully.value = false;
    targetPrice.value = null;
    latestSubmitOrder.value = null;
    invalidInputs.value = [];
  };

  const fetchOrderService = async (child_id: string) => {
    await useAppFetch<ResponseWithValue<UserServicesList>>()
      .eventGetUserServiceShow(child_id)
      .then((response) => {
        orderService.value = response.data;
      })
      .catch((error) => {
        sharedStore.SET_ERROR(error);
      });
  };
  const fetchOrderServiceParent = async (parent_id: string) => {
    await useAppFetch<ResponseWithValue<UserServicesList>>()
      .eventGetUserServiceShow(parent_id)
      .then((response) => {
        orderServiceParent.value = response.data;
      })
      .catch((error) => {
        sharedStore.SET_ERROR(error);
      });
  };
  const fetchOrderOptions = async (child_id: string) => {
    optionsLoading.value = true;
    await useAppFetch<OrderOptionsResponse>()
      .eventGetOrderOptions(child_id)
      .then((response) => {
        orderOptions.value = response;
        orderFormData.value={};
        orderOptions.value.data.forEach((item) => {
          orderFormData.value[item.id] = '';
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
    if (!orderService.value) return;

    if (!orderValidate()) return;
    submitLoading.value = true;
    const fd = new FormData();

    if (orderSelectedProvider.value) {
      fd.append("provider_id", orderSelectedProvider.value.id.toString());
    }
    if (targetPrice.value) {
      fd.append("target_price", targetPrice.value);
    }
    fd.append("service_id", orderService.value.id.toString());

    const ids = Object.keys(orderFormData.value);
    const values = Object.values(orderFormData.value);

    for (const i in values) {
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
    if (!orderService.value) return;

    if (!orderValidate()) return;

    submitLoading.value = true;
    const fd = new FormData();

    if (orderSelectedProvider.value) {
      fd.append("provider_id", orderSelectedProvider.value.id.toString());
    }
    if (targetPrice.value) {
      fd.append("target_price", targetPrice.value);
    }
    fd.append("service_id", orderService.value.id.toString());

    const ids = Object.keys(orderFormData.value);
    const values = Object.values(orderFormData.value);

    for (const i in values) {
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

    await useAppFetch<ResponseWithValue<UserOrder>>()
      .eventMakeOrder(fd)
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
  return {
    orderFormData,
    orderService,
    orderServiceParent,
    orderOptions,
    orderSelectedProvider,
    isOrderCompletedSuccessfully,
    isDirectOrderAccepted,
    isDirectOrderRejected,
    targetPrice,
    submitLoading,
    invalidInputs,
    latestSubmitOrder,
    optionsLoading,
    fetchOrderService,
    fetchOrderServiceParent,
    fetchOrderOptions,
    submitMakeOrder,
    saveOrder,
    orderValidate,
    reset,
  };
});
