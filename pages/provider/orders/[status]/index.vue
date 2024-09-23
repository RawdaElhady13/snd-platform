<template>
  <v-sheet color="transparent" class="provider-orders py-16">
    <v-container>
      <p class="text-primary font-weight-bold py-16">
        {{ orderTitle }}
      </p>

      <v-row>
        <v-col
          cols="12"
          md="4"
          lg="3"
          sm="6"
          v-for="(item, index) in orderList"
          :key="index"
        >
          <BaseOrderVerticalCard
            @card-action="
              goTo(
                ProviderRoutes.orderTypeDetails
                  .replace('__status__', route.params.status.toString())
                  .replace('__id__', item.id.toString())
              )
            "
            :status="route.params.status.toString()"
            :bids_count="item.bids_count"
            :date="item.created_at"
            :image="item.service.icon_path"
            :name="item.service.name"
            :id="item.uid"
          >
          </BaseOrderVerticalCard>
        </v-col>
      </v-row>
      <v-btn v-if="page < lastPage" @click="loadMore"> Load more</v-btn>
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
const fetchOrder = async () => {
  console.log("hh");
  await useAppFetch<ResponseData<ProviderOrder>>()
    .provider.eventGetOrders({status:route.params.status.toString(),page:page})
    .then((response) => {
      orderList.value.push(...response.data);
      lastPage.value = response.meta.last_page;
    });
};
const loadMore = () => {
  if (page.value >= lastPage.value) {
    page.value = lastPage.value;
  }
  if (page.value < lastPage.value) {
    page.value++;
    fetchOrder();
  }
};
definePageMeta({ middleware: ["auth", "snd-provider"] });

onMounted(() => {
  fetchOrder();
});
</script>

<style scoped></style>
