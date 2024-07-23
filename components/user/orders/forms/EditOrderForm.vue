<script setup lang="ts">
import type {
  OrderOption,
  OrderOptionsResponse,
} from "~/interfaces/user/orders/orderOptions.interface";
import type { UserServicesList } from "~/interfaces/user/services-list/servicesList.interface";
import { heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
import { useNotification } from "@kyvg/vue3-notification";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOffer, UserOrder } from "~/interfaces/user/orders/order.interface";

const { notify } = useNotification();
const localePath = useLocalePath();
const sharedStore = useSharedStore();
const makeOrderStore = useMakeOrderStore();
const { submitMakeOrder, orderValidate, saveOrder } = useMakeOrderStore();
const {
  orderFormData,
  orderOptions,
  isOrderCompletedSuccessfully,
  targetPrice,
  submitLoading,
  selectedChildService,
  selectedParentService,
  orderType
} = storeToRefs(makeOrderStore);

const orderDetails = ref<UserOffer | null>(null);

const loading = ref(false);
const loadingType = ref("direct");

const createOrderForm = ref(null);
const route = useRoute();
// const { params } = useRoute();


// const fetchOrderOffer = () => {
//   useAppFetch<ResponseWithValue<UserOffer>>()
//     .eventGetUserOrder(route.params.id.toString())
//     .then((response) => {
//       orderDetails.value = response.data;
//     });
// };

const fetchOrderDetails = () => {
  useAppFetch<ResponseWithValue<UserOrder>>()
    .eventGetUserOrder(route.params.id.toString())
    .then((response) => {
      console.log(response)
       response.data.options.forEach((item)=>{
          const details:MakeOrderFormDataItem={
            id:item.id,
            value:item.native_value,
            type:item.type
          }
          orderFormData.value.push(details)

          
        })
       })
    
};

onMounted(()=>{
  // fetchOrderOffer()
  fetchOrderDetails()
})



const submit = async () => {
  //   if (!resetForm.value) return;
  //@ts-ignore
  const { valid } = await createOrderForm.value.validate();
  if (!orderValidate() || !valid) return;
  console.log(valid);

  submitMakeOrder()
    .finally(() => {
      if (isOrderCompletedSuccessfully.value) {
        notify({
          type: "success",
          title: "Your Order has been successfuly created",
        });
        replaceTo(RoutesManager.orders);
      }
    });
};

const submitSave = async () => {
  //   if (!resetForm.value) return;
  //@ts-ignore
  const { valid } = await createOrderForm.value.validate();
  if (!orderValidate() || !valid) return;
  console.log(valid);

  saveOrder().finally(() => {
    if (isOrderCompletedSuccessfully.value) {
      notify({
        type: "success",
        title: "Your Order has been successfuly saved",
      });
      replaceTo(RoutesManager.orders);
    }
  });
  return;
};

const submitHandler = async (type: string) => {
  //@ts-ignore
  const { valid } = await createOrderForm.value.validate();
  if (!orderValidate() || !valid) return;
  loadingType.value = type;

  if (type === "direct") {
    orderType.value = 'direct';
    goTo(RoutesManager.DirectRequest);
    return;
  }
  if (type === "save") {
    submitSave();
  }
  if (type === "bid") {
    orderType.value = 'bid';
  }
  if (type === "targetPrice") {
    orderType.value = 'target-price';
    return;
  }

  submit()

};


const getItemValues = (orderOption: OrderOption) => {
  if (
    orderOption.type === "select" ||
    orderOption.type === "multiselect" ||
    orderOption.type === "multicheckbox"
  ) {
    return orderOption.values;
  }

  return undefined;
};

const formDate = ref({
  name: null,
  email: null,
});
</script>

<template>
  <div>
    <div v-if="selectedParentService && selectedChildService && orderOptions && !!orderOptions.data.length"
      class="d-flex align-center justify-space-between">
      <div class="routes font-weight-bold mt-5 mb-15 d-flex align-center ga-1">
        <NuxtLink class="text-brand-color-text-default" :to="localePath(RoutesManager.categories)">
          {{ selectedParentService.name }}
        </NuxtLink>
        <v-icon>mdi-chevron-right</v-icon>
        <NuxtLink class="text-primary">
          {{ selectedChildService.name }}
        </NuxtLink>
      </div>
      <BaseGradientBtn @click="submitHandler('save')" :disabled="submitLoading"
        :loading="submitLoading && loadingType === 'save'">
        حفظ الطلب
      </BaseGradientBtn>
    </div>

    <v-form ref="createOrderForm" @submit.prevent="submit">
      <v-row>
        <template v-for="orderOption in orderOptions?.data">
          <v-col cols="12" sm="6">
            <component :is="dynamicTextFieldComponent(orderOption)" :label="orderOption.name"
              :placeholder="orderOption.placeholder" :items="getItemValues(orderOption)"
              :required="orderOption.is_required" v-model="orderFormData[orderOption.id]" :isMultiple="orderOption.type === 'multi_image' ? true : undefined
                " :orderOptionValue="orderOption"></component>
          </v-col>
        </template>
      </v-row>

      <template v-if="orderOptions && orderOptions.data.length && selectedChildService">

        <div class="d-flex align-center justify-center flex-column mt-10">

          <base-gradient-btn @click="submitHandler('direct')" :disabled="submitLoading"
            :loading="submitLoading && loadingType === 'direct'" class="mb-5" width="400" v-if="
              selectedChildService.type === 'all' || selectedChildService.type === 'direct'">
            طلب مباشر
          </base-gradient-btn>

          <base-gradient-btn @click="submitHandler('bid')" type="submit" :disabled="submitLoading"
            :loading="submitLoading && loadingType === 'bid'" class="mb-5" width="400" v-if="
              selectedChildService.type === 'all' ||
              selectedChildService.type === 'bid'
            ">
            طلب عطاء
          </base-gradient-btn>

          <v-dialog v-if="selectedChildService.is_target_price" max-width="500">
            <template v-slot:activator="{ props: activatorProps }">
              <v-btn v-bind="activatorProps" :disabled="submitLoading"
                :loading="submitLoading && loadingType === 'targetPrice'" width="400" color="primary" variant="outlined"
                height="48" class="font-weight-bold" rounded="lg" @click="submitHandler('targetPrice')">
                تحديد سعر
                <template v-slot:prepend>
                  <v-icon color="primary">mdi-plus-circle</v-icon>
                </template>
              </v-btn>
            </template>

            <template v-slot:default="{ isActive }">
              <v-card title="تحديد سعر">
                <v-card-text>
                  <v-text-field type="number" v-model="targetPrice" :rules="[(v) => !!v || 'Required!']"
                    variant="solo-filled" placeholder="Enter your target price"></v-text-field>
                </v-card-text>

                <v-card-actions>
                  <v-spacer></v-spacer>

                  <v-btn text="Send" type="submit" :disabled="!!!targetPrice" variant="elevated" rounded="lg"
                    width="125" class="text-white" color="primary"
                    :loading="submitLoading && loadingType === 'targetPrice'"></v-btn>
                </v-card-actions>
              </v-card>
            </template>
          </v-dialog>
        </div>

        <!-- <div v-if="orderSelectedProvider" class="d-flex align-center justify-center flex-column mt-10">
          <base-gradient-btn :disabled="loadingSubmit" :loading="loadingSubmit" type="submit" class="mb-5" width="400">
             تأكيد الطلب
          </base-gradient-btn>
        </div> -->
      </template>
    </v-form>
  </div>
</template>

<style scoped></style>
