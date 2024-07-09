<script setup lang="ts">
import type {
  OrderOption,
  OrderOptionsResponse,
} from "~/interfaces/user/orders/orderOptions.interface";
import type { UserServicesList } from "~/interfaces/user/services-list/servicesList.interface";
import { heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
const props = defineProps<{
  service: UserServicesList;
}>();

const sharedStore = useSharedStore();

const createOrderForm = ref(null);
const orderOptions = ref<OrderOptionsResponse | null>(null);
const loading = ref(false);

const formData = ref<{ [key: string]: any }>({});
const route = useRoute();

const fetchOrderOptions = () => {
  loading.value = true;
  useAppFetch<OrderOptionsResponse>()
    .eventGetOrderOptions(route.params.child_id.toString())
    .then((response) => {
      orderOptions.value = response;

      orderOptions.value.data.forEach((item) => {
        formData.value[item.id] = null;
      });
    })
    .catch((error) => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};
const submit = async () => {
  //   if (!resetForm.value) return;
  //@ts-ignore
  const { valid } = await createOrderForm.value.validate();
  console.log(valid);
  if (!valid) return;
  loading.value = true;

  return;

  // const fd = new FormData();
  // fd.append("email", email.value);
  // console.log(fd);

  // resetPassword(fd).then(() => {
  //   loading.value = false;
  // });
};

onMounted(() => {
  fetchOrderOptions();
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
              v-model="formData[orderOption.id]"
              :isMultiple="
                orderOption.type === 'multi_image' ? true : undefined
              "
            ></component>
          </v-col>
        </template>
      </v-row>

      <div
        v-if="orderOptions && orderOptions.data.length"
        class="d-flex align-center justify-center flex-column mt-10"
      >
        <base-gradient-btn
          class="mb-5"
          width="400"
          v-if="service.type === 'all' || service.type === 'direct'"
          @click="goTo(RoutesManager.DirectRequest.replace('__parent_id__',$route.params.parent_id.toString()).replace('__child_id__',$route.params.child_id.toString()))"
        >
          طلب مباشر
        </base-gradient-btn>
        <base-gradient-btn
          class="mb-5"
          width="400"
          v-if="service.type === 'all' || service.type === 'bid'"
        >
          طلب عطاء
        </base-gradient-btn>
        <v-btn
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
      </div>
      <div
        v-if="loading"
        class="d-flex justify-center align-center my-16 "
      >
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
        <v-img :src="heros.hero_11" width="100%" height="100%" contain> </v-img>
      </v-sheet>
      <BaseGradientBtn :ripple="false" @click="goTo(RoutesManager.categories)"> الخدمه غير متاحه </BaseGradientBtn>
    </div>
  </v-sheet>
  </div>
</template>

<style scoped></style>
