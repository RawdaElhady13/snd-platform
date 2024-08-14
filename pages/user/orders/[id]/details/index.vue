<script setup lang="ts">
import RoutesManager from "~/core/manager/RoutesManager";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import type {
  Option,
  UserOffer,
} from "~/interfaces/user/orders/order.interface";
const makeOrderStore = useMakeOrderStore();
const route = useRoute();

const orderDetails = ref<UserOffer | null>(null);
  const loading = ref(false);
  const router = useRouter();

const mulitImage = computed(() => {
  if (!orderDetails.value) return;
  [];

  const ar: string[] = [];

  orderDetails.value.options.forEach((item, index) => {
    if (item.type === "multi_image" || item.type === "image") {
      // item.native_value
      ar.push(item.native_value);
    }
  });

  return [...ar];
});

const mulitFile = computed(() => {
  if (!orderDetails.value) return;
  [];

  const ar: string[] = [];

  orderDetails.value.options.forEach((item, index) => {
    if (item.type === "file") {
      // item.native_value
      ar.push(item.native_value);
    }
  });

  return [...ar];
});

const unRepeatedOptions = computed(() => {
  if (!orderDetails.value) return;
  [];

  let arID: number[] = [];
  let ar: Option[] = [];

  orderDetails.value.options.forEach((item, index) => {
    if (!arID.includes(item.id)) {
      arID.push(item.id);
      ar.push(item);
    }
  });

  return ar;
});
const localePath = useLocalePath();
const fetchOrderOffer = () => {
  useAppFetch<ResponseWithValue<UserOffer>>()
    .eventGetUserOrder(route.params.id.toString())
    .then((response) => {
      orderDetails.value = response.data;
    });
};

const reorder = () => {
  goTo(
    RoutesManager.editOrderForm.replace(
      "__order_id__",
      route.params.id.toString()
    )
  );
};


const removeOrder = () => {
  if(!orderDetails.value) return;
  loading.value=true;
  useAppFetch()
    .eventCancelOrder(orderDetails.value.id.toString())
    .then((response) => {
      notifyAlert('success','Your Order has been successfuly Canceled')
    })
    .catch((error) => {
      SET_ERROR(error);

    }).finally(()=>{
      loading.value=false;
      router.push({
        path: localePath(RoutesManager.orders),
        query:{type: 'canceled'}
      })
    })
};

definePageMeta({ middleware: ["auth", "order-details"] });

onMounted(() => {
  fetchOrderOffer();
});
</script>
<template>
  <v-sheet class="py-16">
    <v-container>
      <div v-if="makeOrderStore.optionsLoading" class="d-flex justify-center align-center my-16">
        <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
      </div>
      <div v-if="
        !makeOrderStore.optionsLoading &&
        makeOrderStore.orderOptions &&
        !!!makeOrderStore.orderOptions.data.length
      " class="d-flex align-center justify-center flex-column">
        <v-sheet color="transparent" width="100%" max-width="600" :height="$vuetify.display.smAndDown ? '400' : '600'">
          <v-img :src="heros.hero_11" width="100%" height="100%" contain>
          </v-img>
        </v-sheet>
        <BaseGradientBtn @click="goTo(RoutesManager.categories)" :ripple="false">
          الخدمه غير متاحه
        </BaseGradientBtn>
      </div>

      <UserOrdersCardsOrderCardHorizontalWithDownloadBtn
        v-if="orderDetails && orderDetails.provider"
        :availableProvider="orderDetails.provider"
        :downloadDetails="orderDetails"
        class="mb-16"
      />
      <v-row>
        <template v-for="orderDetail in unRepeatedOptions">
          <template v-if="orderDetail.native_value">

            <v-col cols="12" sm="6"
              v-if="
                orderDetail.type === 'multi_image' ||
                orderDetail.type === 'image'
              "
            >
              <label class="text-h6 font-weight-medium">
                {{ orderDetail.name}}
              </label>
              <BaseFormsSelectImage
                :disabled="true"
                :display-images="mulitImage"
              />
            </v-col>
            
            <v-col cols="12" sm="6" v-if="orderDetail.type === 'file'">
              <label class="text-h6 font-weight-medium">
                {{ orderDetail.name }}
              </label>
              <BaseFormsSelectFile :disabled="true" :display-images="mulitFile" />
            </v-col>
            <v-col cols="12" sm="6" v-else>
              <component
                :is="dynamicTextFieldComponent(orderDetail)"
                :label="orderDetail.name"
                v-model="orderDetail.native_value"
                :disabled="true"
                :orderOptionValue="orderDetail.id"
              ></component>
            </v-col>
          </template>
        </template>
      </v-row>
      <v-row>
        <v-col cols="12" md="6" class="mx-auto">
          <v-btn
            v-if="orderDetails?.status == 'saved' || orderDetails?.status =='canceled'"
            height="50"
            @click="reorder"
            block
            color="primary"
            class="text-surface"
            rounded="lg"
            >Reorder</v-btn
          >
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="6" class="mx-auto">
          <v-btn
            v-if="orderDetails?.status == 'in_progress' || orderDetails?.status =='in_progress_live'"
            height="50"
            @click="removeOrder"
            block
            color="primary"
            class="text-surface"
            rounded="lg"
            >Cancel Order</v-btn
          >
        </v-col>
      </v-row>

      <UserOrdersFormsDetailsOrderForm />

    </v-container>
  </v-sheet>
</template>

<style scoped>
.image-box {
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
  border-radius: 8px;
}
</style>
