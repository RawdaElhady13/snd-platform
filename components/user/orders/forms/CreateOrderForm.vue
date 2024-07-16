<script setup lang="ts">
import type {
  OrderOption,
  OrderOptionsResponse,
} from "~/interfaces/user/orders/orderOptions.interface";
import type { UserServicesList } from "~/interfaces/user/services-list/servicesList.interface";
import { heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
import { useNotification } from "@kyvg/vue3-notification";

const props = defineProps<{
  service: UserServicesList;
}>();

const { notify } = useNotification();
const localePath = useLocalePath();
const sharedStore = useSharedStore();
const makeOrderStore = useMakeOrderStore();
const {
  fetchOrderOptions,
  fetchOrderService,
  submitMakeOrder,
  fetchOrderServiceParent,
} = useMakeOrderStore();
const {
  orderFormData,
  orderOptions,
  orderSelectedProvider,
  orderService,
  orderServiceParent,
  isOrderCompletedSuccessfully,
  targetPrice,
} = storeToRefs(makeOrderStore);

const loading = ref(false);
const loadingSubmit = ref(false);
const loadingType = ref("direct");

const createOrderForm = ref(null);
const route = useRoute();
// const { params } = useRoute();

const submit = async () => {
  //   if (!resetForm.value) return;
  //@ts-ignore
  const { valid } = await createOrderForm.value.validate();
  console.log(valid);
  if (!valid) return;
  loadingSubmit.value = true;

  submitMakeOrder().finally(() => {
    loadingSubmit.value = false;

    if (isOrderCompletedSuccessfully.value) {
      notify({
        type: "success",
        title: "Your Order has been successfuly created",
      });
      replaceTo(RoutesManager.userOrderOffers);
    }
  });
};

const submitHandler = (type: string) => {
  loadingType.value = type;

  if (type === "direct") {
    goTo(
      RoutesManager.DirectRequest.replace(
        "__parent_id__",
        route.params.parent_id.toString()
      ).replace("__child_id__", route.params.child_id.toString())
    );
    return;
  }
  if (type === "all") {
  }
  if (type === "targetPrice") {
  }

  submit();
};

onMounted(() => {
  fetchOrderOptions(route.params.child_id.toString());
  fetchOrderService(route.params.child_id.toString());
  fetchOrderServiceParent(route.params.parent_id.toString());
});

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
</script>

<template>
  <div>
    <div class="routes font-weight-bold mt-5 mb-15 d-flex align-center ga-1">
      <NuxtLink
        v-if="orderServiceParent"
        class="text-brand-color-text-default"
        :to="localePath(RoutesManager.categories)"
      >
        {{ orderServiceParent.name }}
      </NuxtLink>
      <v-icon>mdi-chevron-right</v-icon>
      <NuxtLink v-if="orderService" class="text-primary">
        {{ orderService.name }}
      </NuxtLink>
    </div>

    <v-form ref="createOrderForm" @submit.prevent="submit">
      <v-row>
        <template v-for="orderOption in orderOptions?.data">
          <v-col cols="12" sm="6">
            <component
              :is="dynamicTextFieldComponent(orderOption)"
              :label="orderOption.name"
              :placeholder="orderOption.placeholder"
              :items="getItemValues(orderOption)"
              :required="orderOption.is_required"
              v-model="orderFormData[orderOption.id]"
              :isMultiple="
                orderOption.type === 'multi_image' ? true : undefined
              "
            ></component>
          </v-col>
        </template>
      </v-row>

      <template v-if="orderOptions && orderOptions.data.length">
        <div class="d-flex align-center justify-center flex-column mt-10">
          <base-gradient-btn
            @click="submitHandler('direct')"
            :disabled="loadingSubmit"
            :loading="loadingSubmit && loadingType === 'direct'"
            class="mb-5"
            width="400"
            v-if="service.type === 'all' || service.type === 'direct'"
          >
            طلب مباشر
          </base-gradient-btn>
          <base-gradient-btn
            @click="submitHandler('all')"
            type="submit"
            :disabled="loadingSubmit"
            :loading="loadingSubmit && loadingType === 'all'"
            class="mb-5"
            width="400"
            v-if="service.type === 'all' || service.type === 'bid'"
          >
            طلب عطاء
          </base-gradient-btn>

          <v-dialog max-width="500">
            <template v-slot:activator="{ props: activatorProps }">
              <v-btn
                v-bind="activatorProps"
                :disabled="loadingSubmit"
                :loading="loadingSubmit && loadingType === 'targetPrice'"
                width="400"
                color="primary"
                variant="outlined"
                height="48"
                class="font-weight-bold"
                rounded="lg"
              >
                تحديد سعر
                <template v-slot:prepend>
                  <v-icon color="primary">mdi-plus-circle</v-icon>
                </template>
              </v-btn>
            </template>

            <template v-slot:default="{ isActive }">
              <v-card title="تحديد سعر">
                <v-card-text>
                  <v-text-field
                    type="number"
                    v-model="targetPrice"
                    :rules="[(v) => !!v || 'Required!']"
                    variant="solo-filled"
                    placeholder="Enter your target price"
                  ></v-text-field>
                </v-card-text>

                <v-card-actions>
                  <v-spacer></v-spacer>

                  <v-btn
                    text="Cancel"
                    variant="outlined"
                    rounded="lg"
                    width="125"
                    color="primary"
                    @click="isActive.value = false"
                  ></v-btn>
                  <v-btn
                    text="Send"
                    type="submit"
                    :disabled="!!!targetPrice"
                    variant="elevated"
                    rounded="lg"
                    width="125"
                    class="text-white"
                    color="primary"
                    :loading="loadingSubmit && loadingType === 'targetPrice'"
                    @click="submitHandler('targetPrice')"
                  ></v-btn>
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
      <div v-if="loading" class="d-flex justify-center align-center my-16">
        <v-progress-circular
          :size="50"
          color="primary"
          indeterminate
        ></v-progress-circular>
      </div>
    </v-form>
    <v-sheet
      v-if="orderOptions && !!!orderOptions.data.length"
      color="transparent"
      class="py-16"
    >
      <div class="d-flex align-center justify-center flex-column">
        <v-sheet
          color="transparent"
          width="100%"
          max-width="600"
          :height="$vuetify.display.smAndDown ? '400' : '600'"
        >
          <v-img :src="heros.hero_11" width="100%" height="100%" contain>
          </v-img>
        </v-sheet>
        <BaseGradientBtn
          :ripple="false"
          @click="goTo(RoutesManager.categories)"
        >
          الخدمه غير متاحه
        </BaseGradientBtn>
      </div>
    </v-sheet>
  </div>
</template>

<style scoped></style>
