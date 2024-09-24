<template>
  <v-sheet class="provider-order-details py-16">
    <v-container>
      <div class="routes font-weight-bold mb-10 mt-16 d-flex align-center ga-1">
        <NuxtLink class="text-brand-color-text-default " :to="localePath(ProviderRoutes.orders)">الطلبات</NuxtLink>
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
      <v-card variant="outlined" class="details-card px-10 py-16">
        <div class="w-100 d-flex flex-column align-center justify-center mb-10">
          <h3 class="text-primary text-center head-line">تفاصيل الطلب</h3>
          <v-img width="180" height="40" src="~/assets/img/accessories/acc-5.png"></v-img>
        </div>
        <div class="d-flex ga-7 align-center mb-16">
          <v-avatar size="55" image="~/assets/img/avatar.png"></v-avatar>
          <div class="d-flex flex-column">
            <span class="user-name font-weight-bold">{{
              orderDetails?.user.name
            }}</span>
            <v-rating readonly :length="5" :size="25" :model-value="orderDetails?.user.avg_rate" active-color="primary"
              empty-icon="mdi-star" color="grey-lighten-1" />
          </div>
        </div>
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
        <v-row>
          <v-col cols="12" md="8" class="mx-auto">
            <v-row>

              <template v-if="route.params.status == 'fresh'">
                <v-col class="fresh_order mx-auto mt-14" cols="12" md="4">
                  <v-btn height="45" block rounded="lg" class="text-surface"
                    v-if="!orderDetails?.service.is_target_price" color="primary">قبول</v-btn>
                  <base-gradient-btn height="45" v-if="orderDetails?.service.is_target_price" @click="dialog = true"
                    :loading="ratingLoading" :disabled="ratingLoading" block width="100%">
                    تقديم سعر
                  </base-gradient-btn>
                  <v-dialog v-model="dialog" width="auto">
                    <v-card rounded="lg" :title="$t('target_price')">
                      <v-card-text>
                        <v-text-field type="number" v-model="targetPrice" :rules="[(v) => !!v || 'Required!']"
                          variant="solo-filled" :placeholder="$t('enter_your_target_price')">
                          <template v-slot:prepend-inner>
                            <v-menu>
                              <template v-slot:activator="{ props, isActive }">
                                <v-btn size="small" color="transpernt" variant="plain" :ripple="false" v-bind="props">
                                  {{ selectedCurrency?.slug }}
                                  <template v-slot:append>
                                    <v-icon v-if="isActive">mdi-chevron-up</v-icon>
                                    <v-icon v-else>mdi-chevron-down</v-icon>
                                  </template>
                                </v-btn>
                              </template>
                              <v-list>
                                <v-list-item v-for="(item, i) in currencies" :key="i"
                                  @click="selectedCurrencyHandling(item)">
                                  <v-list-item-title>
                                    {{ item.slug }}
                                  </v-list-item-title>
                                </v-list-item>
                              </v-list>
                            </v-menu>
                          </template>
                        </v-text-field>
                        <v-btn text="Send" height="45" block @click="submitHandler()" variant="elevated" rounded="lg"
                          class="text-white mt-3" color="primary" :loading="loading"></v-btn>
                      </v-card-text>
                    </v-card>
                  </v-dialog>
                </v-col>
                <v-col cols="12" md="4" class="mx-auto mt-14">
                  <v-btn height="45" block rounded="lg" color="grey-darken-1" class="text-surface">مشاركه</v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'direct'">
                <v-col class="direct_order mx-auto mt-14" cols="12" md="5">
                  <v-btn height="45" rounded="lg" class="text-surface" block color="primary"> قبول</v-btn>
                </v-col>
                <v-col cols="12" md="5" class="mx-auto mt-14">
                  <v-btn height="45" rounded="lg" color="grey-darken-1" block>رفض</v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'scheduled'">
                <v-col cols="12" md="6" class="mx-auto">
                  <v-btn height="45" rounded="lg" color="primary" class="text-surface mt-14" block> ابدأ الطلب </v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'completed'">
                <v-col cols="12" md="6" class="mx-auto mt-14">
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
              <v-divider thickness="3" color="primary"></v-divider>


              <template v-if="route.params.status == 'active'">
                <v-col cols="12" md="6" class="mx-auto mt-14">
                  <v-btn color="primary" class="text-surface" rounded="lg" height="45" block> انهاء الطلب </v-btn>
                </v-col>
              </template>

              <template v-if="route.params.status == 'sent'">
                <v-col cols="12" md="4" class="mx-auto mt-14 ">
                  <base-gradient-btn height="45" @click="dialog = true" :loading="ratingLoading"
                    :disabled="ratingLoading" block width="100%">
                    تعديل السعر
                  </base-gradient-btn>
                  <v-dialog v-model="dialog" width="auto">
                    <v-card rounded="lg" :title="$t('target_price')">
                      <v-card-text>
                        <v-text-field type="number" v-model="targetPrice" :rules="[(v) => !!v || 'Required!']"
                          variant="solo-filled" :placeholder="$t('enter_your_target_price')">
                          <template v-slot:prepend-inner>
                            <v-menu>
                              <template v-slot:activator="{ props, isActive }">
                                <v-btn size="small" color="transpernt" variant="plain" :ripple="false" v-bind="props">
                                  {{ selectedCurrency?.slug }}
                                  <template v-slot:append>
                                    <v-icon v-if="isActive">mdi-chevron-up</v-icon>
                                    <v-icon v-else>mdi-chevron-down</v-icon>
                                  </template>
                                </v-btn>
                              </template>
                              <v-list>
                                <v-list-item v-for="(item, i) in currencies" :key="i"
                                  @click="selectedCurrencyHandling(item)">
                                  <v-list-item-title>
                                    {{ item.slug }}
                                  </v-list-item-title>
                                </v-list-item>
                              </v-list>
                            </v-menu>
                          </template>
                        </v-text-field>
                        <v-btn text="Send" height="45" block @click="submitHandler()" variant="elevated" rounded="lg"
                          class="text-white mt-3" color="primary" :loading="loading"></v-btn>
                      </v-card-text>
                    </v-card>
                  </v-dialog> </v-col>
                <v-col cols="12" md="4" class="mx-auto mt-14">
                  <v-btn color="grey-darken-1" class="text-surface" rounded="lg" height="45"
                    append-inner-icon="mdi-trash" block>حذف</v-btn>
                </v-col>
              </template>
            </v-row>
          </v-col>
        </v-row>
      </v-card>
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

const orderTitle = computed(() => {
  if (route.params.status == "direct") {
    return "الطلبات المباشرة";
  }
  if (route.params.status == "fresh") {
    return "الطلبات الجديدة";
  }
  if (route.params.status == "sent") {
    return "الطلبات المرسلة";
  }
  if (route.params.status == "scheduled") {
    return "الطلبات المجدوله";
  }
  if (route.params.status == "completed") {
    return "الطلبات المكتملة";
  }
  if (route.params.status == "active") {
    return "الطلبات النشطه";
  }
  if (route.params.status == "cancelled") {
    return "الطلبات الملغاه";
  }
});

const currencies = ref<currency[]>([]);
const selectedCurrency = ref<currency | null>(null);
const makeOrderStore = useMakeOrderStore();
const { currencyId, targetPrice } = storeToRefs(makeOrderStore);

const submitHandler = () => { };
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
const selectedCurrencyHandling = (currency: currency) => {
  selectedCurrency.value = currency;
  currencyId.value = currency.id;
};
onMounted(() => {
  fetchCurrencies();
});

// const obj=ref({
//     1:{'route':route.params.status,'name':'الطلبات الجديده'},
//     2:{},
// })

definePageMeta({ middleware: ["auth", "snd-provider"] });

const addRating = (id: string) => {
  ratingLoading.value = true;

  const fd = new FormData();
  fd.append("rate", rating.value.toString());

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

const fetchOrderDetails = () => {
  useAppFetch<ProviderOrderResponse>()
    .provider.eventGetOrder(
      route.params.id.toString(),
      route.params.status.toString()
    )
    .then((response) => {
      orderDetails.value = response.data;
      const ar: number[] = [];
      const repeatedId: number[] = [];
      const obj = {};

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
    });
};

onMounted(() => {
  fetchOrderDetails();
});
</script>

<style scoped lang="scss">
.details-card {
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 1em;
}
</style>