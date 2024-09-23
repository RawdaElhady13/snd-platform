<template>
  <v-sheet color="transparent" class="provider-orders py-16">
    <v-container>
      <p class="text-primary py-16">
        {{ route.params.status }}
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
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type { ProviderOrder } from "~/interfaces/provider/orders/order.interface";
import type { ResponseData } from "~/interfaces/response/response.interface";
const route = useRoute();
const orderList = ref<ProviderOrder[]>([]);
const fetchOrder = async () => {
  console.log("hh");
  await useAppFetch<ResponseData<ProviderOrder>>()
    .provider.eventGetOrders(route.params.status.toString(), "all")
    .then((response) => {
      orderList.value = response.data;
    });
};
definePageMeta({middleware : ['auth','snd-provider']})

onMounted(() => {
  fetchOrder();
});
</script>

<style scoped></style>
