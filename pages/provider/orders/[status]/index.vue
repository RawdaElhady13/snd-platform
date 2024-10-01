<template>
  <v-sheet color="transparent" class="provider-orders py-16">
    <v-container>
      <div class="routes font-weight-bold mb-5  d-flex align-center ga-1">
      <NuxtLink class="text-brand-color-text-default " :to="localePath(ProviderRoutes.orders)">{{ $t('orders') }}</NuxtLink>
        <v-icon v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
        <v-icon v-else>mdi-chevron-right</v-icon>
      <p class="text-primary font-weight-bold py-16">
        {{ orderTitle }}
      </p>
    </div>

      <v-row>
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
      </v-row>
      <BaseGradientBtn :disabled="loading" :loading="loading" class="mx-auto mt-13" width="250" block v-if="page < lastPage"
        @click="loadMore"> Load more</BaseGradientBtn>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type { ProviderOrder } from "~/interfaces/provider/orders/order.interface";
import type { ResponseData } from "~/interfaces/response/response.interface";
const route = useRoute();
const orderList = ref<ProviderOrder[]>([]);
const page = ref(1);
const lastPage = ref(0);
const loading = ref(false)
const localePath=useLocalePath()
const {t} = useI18n();
const orderTitle = computed(() => {
  if (route.params.status == "direct") {
    return t('my_direct_order');
  }
  if (route.params.status == "fresh") {
    return  t('new_orders');
  }
  if (route.params.status == "sent") {
    return  t('received_orders');
  }
  if (route.params.status == "in_progress") {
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
  console.log("hh");
  await useAppFetch<ResponseData<ProviderOrder>>()
    .provider.eventGetOrders({ status: route.params.status.toString(), page: page })
    .then((response) => {
      orderList.value.push(...response.data);
      lastPage.value = response.meta.last_page;
    });
};
const loadMore = () => {
  if (page.value >= lastPage.value) {
    page.value = lastPage.value;
    return
  }

  page.value++;
  loading.value = true
  fetchOrder().then(() => {
    loading.value = false
  })

};
definePageMeta({ middleware: ["auth", "snd-provider"] });

onMounted(() => {
  fetchOrder();
});
</script>

<style scoped></style>
