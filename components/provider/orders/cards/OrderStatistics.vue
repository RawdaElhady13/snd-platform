<script setup lang="ts">
import { icons } from "~/core/manager/AssetsManager";
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type {
  ProviderOrderStatistics,
  ProviderOrderStatisticsResponse,
} from "~/interfaces/provider/orderStatistics/orderStatistics";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";

const {t} = useI18n();

const orderStatistics = ref({
  1: { icon: icons.icon_13, title: t('received_orders') , slug: "sent" },
  2: { icon: icons.icon_14, title:  t('new_orders') , slug: "fresh" },
  3: { icon: icons.icon_15, title: t('my_direct_order') , slug: "direct" },
  4: { icon: icons.icon_16, title: t('active_orders') , slug: "active" },
  5: { icon: icons.icon_17, title: t('completed_orders') , slug: "completed" },
  6: { icon: icons.icon_18, title: t('scheduled_orders') , slug: "scheduled" },
  7: { icon: icons.icon_19, title: t('canceled_orders') , slug: "cancelled" },
});

const statistcs = ref<ProviderOrderStatisticsResponse | null>(null);

const fetchOrderStatistics = () => {
  useAppFetch<ResponseWithValue<ProviderOrderStatistics>>()
    .provider.eventGetOrderStatistics()
    .then((response) => {
      statistcs.value = response;
    });
};

onMounted(() => {
  fetchOrderStatistics();
});
</script>
<template>
  <v-sheet color="transparent" class="py-16">
    <v-container>
      <v-row>
        <v-col
          cols="12"
          md="4"
          sm="6"
          v-for="(item, index) in orderStatistics"
          :key="index"
        >
          <v-card @click="goTo(ProviderRoutes.ordersType.replace('__status__',item.slug))"
            class="d-flex flex-column align-center justify-center py-5 ga-1 mx-auto"
            max-width="350"
            min-height="150"
            variant="outlined"
            color="primary"
            rounded="lg"
          >
            <v-sheet width="50" height="50" class="mb-3">
              <v-img
                width="100%"
                height="100%"
                contain
                :src="item.icon"
              ></v-img>
            </v-sheet>
            <p class="text-primary font-weight-bold">
              {{ statistcs ? statistcs.data[item.slug] : 0 }}
            </p>
            <p class="text-brand-color-text-default font-weight-bold text-md-h6 h6">
              {{ item.title }}
            </p>
          </v-card>
        </v-col>
      </v-row>
     
    </v-container>
  </v-sheet>
</template>


<style scoped></style>


