<template>
  <v-sheet class="provider-order-details py-16">
    <v-container>
      <div class="routes font-weight-bold mb-10 mt-16 d-flex align-center ga-1">
        <NuxtLink class="text-brand-color-text-default " :to="localePath(ProviderRoutes.orders)">{{ $t('orders') }}
        </NuxtLink>
        <v-icon v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
        <v-icon v-else>mdi-chevron-right</v-icon>
        <NuxtLink class="text-brand-color-text-default " :to="localePath(
          ProviderRoutes.ordersType.replace(
            '__status__',
            route.params.status.toString()
          )
        )
          ">
          {{ orderTitle }}
        </NuxtLink>
        <v-icon v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
        <v-icon v-else>mdi-chevron-right</v-icon>
        <NuxtLink class="text-primary">
          {{ orderDetails?.service.name }}
        </NuxtLink>
      </div>

      <v-card v-if="orderDetails" variant="outlined" class="details-card px-10 py-16">
        <div class="w-100 d-flex flex-column align-center justify-center mb-10">
          <h3 class="text-primary text-center head-line">{{ $t('order_details') }}</h3>
          <v-img width="180" height="40" src="~/assets/img/accessories/acc-5.png"></v-img>
        </div>
        <v-row>
          <v-col cols="12" sm="6">
            <div class="d-flex ga-7 align-center mb-6">
              <v-avatar size="55" image="~/assets/img/avatar.png"></v-avatar>
              <div class="d-flex flex-column">
                <span class="user-name font-weight-bold">{{
                  orderDetails?.user.name
                }}</span>
                <v-rating readonly :length="5" :size="25" :model-value="orderDetails?.user.avg_rate"
                  active-color="primary" empty-icon="mdi-star" color="grey-lighten-1" />
              </div>
            </div>
          </v-col>
          <v-col cols="12" sm="3" v-if="orderDetails.target_price || orderDetails.provider_bid_price">

            <div v-if="orderDetails.target_price" class="font-weight-bold w-100 mb-5 d-flex  ga-1">
              <span class="text-primary">{{ $t("price") }} : </span>
              <span class="">
                {{
                  orderDetails.target_price
                }}
                {{ orderDetails.currency ? orderDetails.currency.name : '' }}
              </span>
            </div>
            <div v-else class="font-weight-bold w-100 mb-5 d-flex  ga-1">
              <span class="text-primary">{{ $t("price") }} : </span>
              <span class="">
                {{
                  orderDetails.provider_bid_price
                }}
                {{
                  !!orderDetails.provider_bid_currency ? orderDetails.provider_bid_currency.name : ""
                }}
              </span>
            </div>
          </v-col>



          <v-col cols="12" sm="3">

            <div class="font-weight-bold w-100  mb-5 d-flex align-center ga-1">
              <span class="text-primary">{{ $t("distance") }} : </span>
              <span class="">
                {{ orderDetails.distance_from_to }}
                km
              </span>

            </div>
          </v-col>




        </v-row>
        <v-row>
          <template v-for="(item, index) in unRepeatedOptions" :key="index">
            <v-col cols="12" md="6">
              <component :display-images="optionValuesList[index]" :display-files="optionValuesList[index]"
                :disabled="true" v-model="optionValuesList[index]" :label="item.name"
                :is="dynamicTextFieldComponent(item)" :items="item.values" :orderOptionValue="item">
              </component>
            </v-col>
          </template>

        </v-row>

        <v-col v-if="route.params.status == 'active'" cols="12" class="mt-10 mb-10">
          <v-divider class="border-opacity-75" thickness="2" color="primary"></v-divider>
        </v-col>
        <v-form v-if="route.params.status == 'active'" ref="completeForm" @submit.prevent="cancelOrderHandling">
          <v-row>
            <v-col cols="12" md="6">
              <BaseSelectImage :required="true" is-multiple="true" v-model="contractImages"
                :label="$t('copy_of_the_contract')" />
            </v-col>
            <v-col cols="12" md="6">
              <BaseSelectImage :required="true" :is-multiple="true" v-model="inssuranceImages"
                :label="$t('insurance_copy')" />
            </v-col>
            <v-col cols="12" md="6" class="mx-auto mt-5">
              <v-btn :loading="cancelLoading" :disabled="cancelLoading" type="submit" color="primary"
                class="text-surface" rounded="lg" height="45" block>{{ $t('order_cancel') }}</v-btn>
            </v-col>
          </v-row>
        </v-form>

        <v-row>
          <v-col cols="12" md="8" class="mx-auto mt-10">
            <v-row>

              <template v-if="route.params.status == 'fresh' && orderDetails">
                <v-col v-if="orderDetails.target_price" class="fresh_order mx-auto " cols="12" md="5">
                  <v-btn :loading="submitLoading" @click="handleSubmit" height="45" block rounded="lg"
                    class="text-surface" color="primary">{{ $t('acceptt') }}</v-btn>
                </v-col>

                <v-col v-if="!orderDetails.target_price" class="fresh_order mx-auto " cols="12" md="5">
                  <BaseCurrencyDialog v-model="offerPriceDialog" :loading="submitLoading" :targetPrice="targetPrice"
                    @change-price="handleChangePrice" @submitOrderPrice="handleSubmit"
                    @selectedCurrencyHandling="handleSelectedCurrency" :currencies="currencies"
                    :selected-currency="selectedCurrency">
                    <template v-slot="activatorProps">
                      <v-btn :disabled="submitLoading" :loading="submitLoading" v-bind="activatorProps" height="45"
                        rounded="lg" class="text-surface" color="primary" block>{{ $t('add_price') }}</v-btn>
                    </template>
                  </BaseCurrencyDialog>
                </v-col>

                <v-col cols="12" md="5" class="mx-auto ">
                  <!-- <v-btn href="https://wa.me/whatsappphonenumber/?text=urlencodedtext" height="45" block rounded="lg" color="grey-darken-1" class="text-surface">{{ $t('share')
                    }}</v-btn>
                    <a href="whatsapp://send?text='<<HERE GOES THE URL ENCODED TEXT YOU WANT TO SHARE>>'" data-action="share/whatsapp/share">Share via Whatsapp</a> -->
                  <BaseShareDialog v-model="shareDialog" :loading="loading">
                    <template v-slot="activatorProps">
                      <v-btn height="45" block rounded="lg" v-bind="activatorProps" color="grey-darken-1"
                        class="text-surface">{{ $t('share')
                        }}</v-btn>
                    </template>
                  </BaseShareDialog>
                </v-col>
              </template>

              <template v-if="route.params.status == 'direct' && orderDetails">
                <v-col class="direct_order mx-auto " cols="12" sm="6" md="5">
                  <v-btn :loading="submitLoading" :disabled="submitLoading" @click="acceptOrder('in_progress')"
                    height="45" rounded="lg" class="text-surface" block color="primary">
                    {{ $t('acceptt') }}</v-btn>
                </v-col>
                <v-col cols="12" sm="6" md="5" class="mx-auto">
                  <v-btn :loading="loading" :disabled="loading" @click="acceptOrder('rejected')" height="45"
                    rounded="lg" color="grey-darken-1" block>{{ $t('reject') }}</v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'scheduled' && orderDetails">
                <v-col cols="12" sm="6" class="mx-auto">
                  <v-btn :loading="submitLoading" :disabled="submitLoading" @click="acceptOrder('in_progress_live')"
                    height="45" rounded="lg" color="primary" class="text-surface " block> {{ $t('start_order') }}
                  </v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'completed' && orderDetails">
                <v-col cols="12" sm="6" class="mx-auto ">
                  <v-btn color="primary" class="text-surface" rounded="lg" height="45" @click="dialog = true"
                    :loading="ratingLoading" :disabled="ratingLoading" block width="100%">
                    {{ $t("evaluation") }}
                  </v-btn>
                </v-col>
                <v-dialog v-model="dialog" width="auto">
                  <v-card class="d-flex align-center flex-column pa-10" rounded="lg">
                    <h5 class="text-h5">{{ $t("evaluationn") }}</h5>
                    <v-rating hover v-model="rating" active-color="primary" color="grey-lighten-1" class="mt-6 mb-6"
                      size="30" empty-icon="mdi-star"></v-rating>
                    <div class="d-flex flex-column" v-if="orderDetails">
                      <v-text-field :placeholder="$t('add_comment')" v-model="textInput" class="mt-2"
                        variant="solo-filled" type="text" density="compact">
                      </v-text-field>
                      <base-gradient-btn @click="addRating(orderDetails.id.toString())" min-width="325px" height="40"
                        :loading="ratingLoading" :disabled="ratingLoading">
                        {{ $t("confirm") }}
                      </base-gradient-btn>
                    </div>
                  </v-card>
                </v-dialog>
              </template>

              <template v-if="route.params.status == 'sent' && orderDetails">
                <v-col v-if="!orderDetails.target_price" cols="12" sm="6" md="5" class="mx-auto">
                  <BaseCurrencyDialog v-model="updatePriceDialog" :loading="submitLoading" :targetPrice="targetPrice"
                    @change-price="handleChangePrice" @submitOrderPrice="updatePrice"
                    @selectedCurrencyHandling="handleSelectedCurrency" :currencies="currencies"
                    :selected-currency="selectedCurrency">
                    <template v-slot="activatorProps">
                      <v-btn :loading="submitLoading" :disabled="submitLoading" v-bind="activatorProps" height="45"
                        rounded="lg" class="text-surface" color="primary" block>{{ $t('edit_price') }}</v-btn>
                    </template>
                  </BaseCurrencyDialog>
                </v-col>
                <v-col cols="12" sm="6" md="5" class="mx-auto ">
                  <v-btn @click="deleteHandler" :loading="deleteLoading" :disabled="deleteLoading" color="grey-darken-1"
                    class="text-surface" rounded="lg" height="45" append-inner-icon="mdi-trash" block>{{ $t('delete')
                    }}</v-btn>
                </v-col>
              </template>

            </v-row>
          </v-col>
        </v-row>
      </v-card>
      <div v-if="formLoading" class="d-flex justify-center align-center my-16">
        <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
      </div>

    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type {
  ProviderOrder,
  ProviderOrderResponse,
  Option,
} from "~/interfaces/provider/orders/order.interface";
import type {
  ResponseData,
  ResponseWithValue,
} from "~/interfaces/response/response.interface";
import type { currency } from "~/interfaces/shared/shared.interface";
import type { Type } from "~/interfaces/user/orders/directOrderBids";
import type { Provider } from "~/interfaces/user/orders/order.interface";
import type { OrderOption } from "~/interfaces/user/orders/orderOptions.interface";
const route = useRoute();
const localePath = useLocalePath()
const orderDetails = ref<ProviderOrder | null>(null);
const optionValuesList = ref<any[]>([]);
const unRepeatedOptions = ref<Option[]>([]);
const dialog = ref(false);
const rating = ref(1);
const ratingLoading = ref(false);
const textInput = ref(null);
const loading = ref(false);
const offerPriceDialog = ref(false)
const shareDialog = ref(false);
const updatePriceDialog = ref(false)
const images = ref([])
const completeForm = ref(null)
const contractImages = ref([])
const inssuranceImages = ref([])
const formLoading = ref(false)
const submitLoading = ref(false)
const deleteLoading = ref(false)
const cancelLoading = ref(false)
type ActionStatusType = 'rejected' | 'in_progress' | 'completed' | 'in_progress_live' | 'sent'
const { t } = useI18n();

const orderTitle = computed(() => {
  if (route.params.status == "direct") {
    return t('my_direct_order');
  }
  if (route.params.status == "fresh") {
    return t('new_orders');
  }
  if (route.params.status == "sent") {
    return t('received_orders');
  }
  if (route.params.status == "scheduled") {
    return t('scheduled_orders');
  }
  if (route.params.status == "completed") {
    return t('completed_orders');
  }
  if (route.params.status == "active") {
    return t('active_orders');
  }
  if (route.params.status == "cancelled") {
    return t('canceled_orders');
  }
});



const currencies = ref<currency[]>([]);
const selectedCurrency = ref<currency | null>(null);
const makeOrderStore = useMakeOrderStore();

const targetPrice = ref<number | null>(null)
const currencyId = ref<null | number>(null)

// watch(orderDetails.value?.provider_bid_id, (newValue) => {
//   if (orderDetails.value) 
//   {
//     orderDetails.value.provider_bid_price = newValue
//   }
// },{deep:true})

const fetchCurrencies = () => {
  useAppFetch<ResponseData<currency>>()
    .shared.eventGetCurrencies()
    .then((response) => {
      currencies.value = response.data;
      if (currencies.value.length) {
        selectedCurrency.value = response.data[0];



        currencyId.value = response.data[0].id;
      }
    });
};
// const submit = async (status: string) => {
//   //@ts-ignore
//   const { valid } = await completeForm.value.validate()
//   if (!valid) return
//   const fd = new FormData()
//   for (const [i, item] of contractImages.value.entries()) {

//     fd.append(`item_images[${i}]`, item)
//   }
//   for (const [i, item] of inssuranceImages.value.entries()) {

//     fd.append(`invoice_images[${i}]`, item)
//   }
//   submitLoading.value = true
//   useAppFetch<ResponseData<ProviderOrder>>().
//     provider.eventOrderAcceptReject(status, route.params.id.toString(), fd).
//     then((response) => {

//     }).catch((error) => {
//       SET_ERROR(error)
//     }).finally(() => {
//       submitLoading.value = false
//     })
// }
// const selectedCurrencyHandling = (currency: currency) => {
//   selectedCurrency.value = currency;
//   currencyId.value = currency.id;
// };
const acceptOrder = (status: ActionStatusType) => {
  const fd = new FormData()
  if (status == 'completed') {

    // fd.append('')

    // send item_images[]

    // send invoice_images[] 

  }
  if (status == 'rejected') {
    loading.value = true
    replaceTo(ProviderRoutes.orders);
  }
  if (status == 'in_progress_live') {
    submitLoading.value = true
    replaceTo(ProviderRoutes.orderTypeDetails.replace('__status__', 'active').replace('__id__', route.params.id.toString()))

  }
  if (status == 'in_progress' && orderDetails.value?.target_price) {
    submitLoading.value = true
    replaceTo(ProviderRoutes.ordersType.replace('__status__', 'sent'))
  }
  if (status == 'in_progress' && !orderDetails.value?.target_price) {
    submitLoading.value = true
    replaceTo(ProviderRoutes.ordersType.replace('__status__', 'in_progress'))
  }
  useAppFetch<ResponseData<ProviderOrder>>().
    provider.eventOrderAcceptReject(status, route.params.id.toString(), fd).
    then((response) => {
      notifyAlert('success', response.meta.message ? response.meta.message : t('order_done_msg'))
    }).catch((error) => {
      SET_ERROR(error)
    }).finally(() => {
      submitLoading.value = false
      loading.value = false
    })
}

const handleSubmit = () => {
  if (!targetPrice.value || !currencyId.value) return
  submitLoading.value = true
  let price = targetPrice.value.toString().replace(',', '')
  useAppFetch<ResponseData<ProviderOrder>>()
    .provider.eventOrderMakeBid(price, 'welcome SND', route.params.id.toString(), currencyId.value.toString()).then((response) => {

      notifyAlert('success', response.meta.message ? response.meta.message : t('add_price_msg'))
      if (!orderDetails.value?.target_price && orderDetails.value?.provider_bid_price) {
        fetchOrderDetails()
      }
      replaceTo(ProviderRoutes.orderTypeDetails.replace('__status__', 'sent').replace('__id__', route.params.id.toString()))
    }).catch((error) => {
      SET_ERROR(error)
    }).finally(() => {
      offerPriceDialog.value = false
      updatePriceDialog.value = false
      submitLoading.value = false

    })

}
const handleSelectedCurrency = (value: any) => {
  selectedCurrency.value = value
  currencyId.value = value.id;

}
const deleteHandler = () => {
  deleteLoading.value = true
  useAppFetch<ResponseWithValue<ProviderOrder>>().provider.eventDeleteOrder(orderDetails.value?.provider_bid_id).then((response) => {
    notifyAlert('success', response.meta.message)
    replaceTo(ProviderRoutes.ordersType.replace('__status__', 'sent'))
  }).catch((error) => {
    SET_ERROR(error)

  }).finally(() => {
    deleteLoading.value = false
  })
}
const addRating = (id: string) => {
  ratingLoading.value = true;

  const fd = new FormData();
  fd.append("rate_user", rating.value.toString());
  if (textInput.value) {

    fd.append("comment_user", textInput.value)
  }

  useAppFetch<ResponseWithValue<string>>()
    .provider.eventAddRating(id.toString(), fd)
    .then((response) => {
      notifyAlert("success", response.meta.message);
    })
    .catch((error) => {
      SET_ERROR(error);
    })
    .finally(() => {
      ratingLoading.value = false;
      dialog.value = false;
    });
};
const handleChangePrice = (value: any) => {
  targetPrice.value = value
}
const fetchOrderDetails = () => {
  unRepeatedOptions.value=[]
  orderDetails.value = null
  formLoading.value = true
  useAppFetch<ProviderOrderResponse>()
    .provider.eventGetOrder(
      route.params.id.toString(),
      route.params.status.toString()
    )
    .then((response) => {
      formLoading.value = false
      orderDetails.value = response.data;
      const ar: number[] = [];
      const repeatedId: number[] = [];
      const obj = {};

      if (orderDetails.value && orderDetails.value.target_price && orderDetails.value.currency) {

        targetPrice.value = orderDetails.value.target_price.toString();
        currencyId.value = orderDetails.value.currency.id;
      }

      for (const [index, item] of response.data.options.entries()) {
        // START SETTING THE OPTINS
        if (!ar.includes(item.id)) {
          ar.push(item.id);
          unRepeatedOptions.value.push(item);
        }
        // END SETTING THE OPTINS
      }
      for (const [index, item] of unRepeatedOptions.value.entries()) {
        // START SETTING THE UNREPEATED VALUES
        if (item.type == "select" || item.type == "multicheckbox") {
          optionValuesList.value.push(
            item.values.map((optionItem) => optionItem.id)
          );
          continue;
        }
        if (item.type == "multiselect") {
          console.log(item);
          optionValuesList.value.push(item.values);
          continue;
        }
        if (item.type == "image") {
          console.log(item);
          optionValuesList.value.push([item.native_value]);
          continue;
        }
        if (item.type == "file") {
          console.log(item);
          optionValuesList.value.push([item.native_value]);
          continue;
        }
        optionValuesList.value.push(item.native_value);
        // END SETTING THE UNREPEATED VALUES

        // START SETTING THE REPEATED VALUES
        if (item.type == "multi_image") {
          const ar: any = [];
          response.data.options.forEach((option) => {
            if (option.id == item.id) {
              ar.push(option.native_value);
            }
          });
          optionValuesList.value[index] = [...ar];
          continue;
        }
        if (item.type == "multi_file") {
          const ar: any = [];
          response.data.options.forEach((option) => {
            if (option.id == item.id) {
              ar.push(option.native_value);
            }
          });
          optionValuesList.value[index] = [...ar];
          continue;
        }
        // END SETTING THE REPEATED VALUES
      }
    }).catch((error) => {
      SET_ERROR(error)
    }).finally(() => {
    })
};
const updatePrice = () => {
  if (!targetPrice.value || !currencyId.value) return
  submitLoading.value = true
  useAppFetch<ResponseWithValue<ProviderOrder>>()
    .provider.eventOrderUpdateBid(orderDetails.value?.provider_bid_id, targetPrice.value.toString(), 'welcome', currencyId.value.toString()).then((response) => {
      fetchOrderDetails()
      notifyAlert('success', response.meta.message)
    }).catch((error) => {
      SET_ERROR(error)
    }).finally(() => {
      offerPriceDialog.value = false
      updatePriceDialog.value = false
      submitLoading.value = false

    })
}

const cancelOrderHandling = async () => {
  if (!orderDetails.value?.id) return;
  //@ts-ignore
  const { valid } = await completeForm.value.validate()
  if (!valid) return;
  const fd = new FormData();

  if (Array.isArray(inssuranceImages.value)) {
    inssuranceImages.value.forEach((item, index) => {
      fd.append(`invoice_images[${index}]`, item)
    })
  } else {

    fd.append(`invoice_images[0]`, inssuranceImages.value)
  }

  if (Array.isArray(contractImages.value)) {
    contractImages.value.forEach((item, index) => {
      fd.append(`item_images[${index}]`, item)
    })
  } else {

    fd.append(`item_images[0]`, contractImages.value)
  }

  cancelLoading.value = true
  useAppFetch<ResponseWithValue<ProviderOrder>>().provider.eventOrderAcceptReject('completed', orderDetails.value?.id.toString(), fd)
    .then((response) => {
      notifyAlert('success', response.meta.message ? response.meta.message : 'cancel_order_msg')
      replaceTo(ProviderRoutes.ordersType.replace('__status__', 'completed'))
    })

    .catch((error) => {
      SET_ERROR(error)

    }).finally(() => {
      cancelLoading.value = false
    })
}

onMounted(() => {
  fetchCurrencies();
  fetchOrderDetails();
});
definePageMeta({ middleware: ["auth", "snd-provider"] });

</script>

<style scoped lang="scss">
.details-card {
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 1em;
}
</style>