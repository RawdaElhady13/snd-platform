<template>
  <v-sheet color="transparent" class="provider-orders py-16">
    <v-container>
      <div class="routes font-weight-bold mb-5  d-flex align-center ga-1">
        <NuxtLink class="text-brand-color-text-default " :to="localePath(ProviderRoutes.orders)">{{ $t('orders') }}
        </NuxtLink>
        <v-icon v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
        <v-icon v-else>mdi-chevron-right</v-icon>
        <p class="text-primary font-weight-bold py-16">
          {{ orderTitle }}
        </p>
      </div>

      <v-row>
        <v-col v-if="loading">
          <div  class="d-flex justify-center align-center my-16">
            <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
          </div>
        </v-col>
        <v-col cols="12" md="4" lg="3" sm="6" v-for="(item, index) in orderList" :key="index">
          <BaseOrderVerticalCard @card-action="
            goTo(
              ProviderRoutes.orderTypeDetails
                .replace('__status__', route.params.status.toString())
                .replace('__id__', item.id.toString())
            )
            " :status="route.params.status.toString()" :bids_count="item.bids_count" :date="item.created_at"
            :image="item.service.icon_path" :name="item.service.name" :id="item.uid">
          </BaseOrderVerticalCard>

        </v-col>

        <v-col cols="12" md="6" class="mx-auto" v-if="!!!orderList.length && !loading">
          <div class="d-flex align-center justify-center flex-column">
            <v-sheet color="transparent" width="100%" max-width="600"
              :height="$vuetify.display.smAndDown ? '400' : '600'">
              <v-img :src="heros.hero_11" width="100%" height="100%" contain>
              </v-img>
            </v-sheet>
            <BaseGradientBtn :ripple="false"> {{ $t('no_requests') }} </BaseGradientBtn>
          </div>

        </v-col>

      </v-row>
      <BaseGradientBtn :disabled="loadMoreLoading" :loading="loadMoreLoading" class="mx-auto mt-13" width="250" block
        v-if="page < lastPage" @click="loadMore"> Load more</BaseGradientBtn>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type { ProviderOrder } from "~/interfaces/provider/orders/order.interface";
import type { ResponseData } from "~/interfaces/response/response.interface";
import { heros } from "~/core/manager/AssetsManager";
const route = useRoute();
const orderList = ref<ProviderOrder[]>([]);
const page = ref(1);
const lastPage = ref(0);
const loading = ref(true)
const localePath = useLocalePath()
const { t } = useI18n();
const loadMoreLoading = ref(false)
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
const fetchOrder = async () => {

  console.log("page", page.value);
  await useAppFetch<ResponseData<ProviderOrder>>()
    .provider.eventGetOrders({ status: route.params.status.toString(), page: page.value })
    .then((response) => {
      orderList.value.push(...response.data);
      lastPage.value = response.meta.last_page;
    })
};
const loadMore = () => {
  if (page.value >= lastPage.value) {
    page.value = lastPage.value;
    return
  }
  loadMoreLoading.value = true
  page.value++;
  fetchOrder().finally(() => {
    loadMoreLoading.value = false
  });

};
definePageMeta({ middleware: ["auth", "snd-provider"] });

onMounted(() => {
  loading.value = true
  fetchOrder().finally(() => {
    loading.value = false
  });
});
</script>

<style scoped></style>
