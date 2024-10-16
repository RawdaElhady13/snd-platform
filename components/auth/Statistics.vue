<template>
  <v-container>
    <h2 class="text-primary mb-10">{{ $t('statistics') }}</h2>
    <div v-if="loading" class="d-flex justify-center align-center my-16">
      <v-progress-circular
        :size="50"
        color="primary"
        indeterminate
      ></v-progress-circular>
    </div>

    <v-row v-if="!loading">
      <v-col cols="12" md="6">
        <div class="py-10 chart-border rounded-xl" height="100%">
          <div class="date-continer mb-3 px-5">
            <v-row>
              <v-col cols="12" sm="6">
                <label class="text-primary">{{ $t("from") }}</label>
                <vue-date-picker
                  class="mt-2"
                  :max-date="date"
                  v-model="dataFrom"
                  @update:model-value="filterData"
                  :enable-time-picker="false"
                >
                </vue-date-picker>
              </v-col>
              <v-col cols="12" sm="6">
                <label class="text-primary">{{ $t("to") }}</label>
                <vue-date-picker
                  class="mt-2"
                  :min-date="dataFrom"
                  :max-date="date"
                  v-model="dataTo"
                  @update:model-value="filterData"
                  :enable-time-picker="false"
                >
                </vue-date-picker>
              </v-col>
            </v-row>
          </div>
          <div v-if="has_data">
            <div class="chart-wrap">
              <span class="total-service text-subtitle-1 text-center">
                {{ $t('total') }}
                <br />
                <span
                  >{{
                    statisticsServicesData?.services.total_services_count
                  }}
                  {{ $t('order') }}</span
                >
              </span>
              <div
                id="chart"
                class="chart-container d-flex align-center justify-center"
              ></div>
            </div>

            <div class="d-flex align-center justify-center mt-5 px-5">
              <v-row>
                <v-col
                  cols="12"
                  sm="6"
                  v-for="(item, index) in chartOptions.labels"
                >
                  <div
                    class="h-100 series-item d-flex justify-space-between flex-column"
                  >
                    <span class="name"
                      ><span
                        class="name-circle"
                        :style="{ borderColor: colors[index] }"
                      ></span
                      >{{ item }}
                    </span>
                    <span
                      class="value d-flex align-center justify-center mt-3"
                      :style="{
                        backgroundColor: colors[index] + '18',
                        color: colors[index],
                      }"
                    >
                      {{ chartOptions.series[index] }}
                    </span>
                  </div>
                </v-col>
              </v-row>
            </div>
          </div>

          <div
            v-if="!has_data"
            class="d-flex align-center justify-center text-primary text-h5 py-16"
          >
             {{ $t('no_data') }}
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="6">
        <v-card
          rounded="xl"
          elevation="0"
          color="transparent"
          class="chart-border py-10 px-5"
        >
          <div class="orders-statistics-container">
            <div
              v-for="(item, index) in statisticsServicesData?.service_orders"
              class="orders-box mb-2"
            >
              <span class="name"> {{ item.name }} </span>
              <div class="order-progress-bar mt-1 mb-1">
                <span
                  class="distance"
                  :style="{
                    width:
                      calculateWidthOfOrders(item.count) > 100
                        ? 100 + '%'
                        : calculateWidthOfOrders(item.count) + '%',
                  }"
                ></span>
                <span class="count">{{ item.count }}</span>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import VueDatePicker from "@vuepic/vue-datepicker";
import moment from "moment";
import type {
  ServiceOrder,
  StatisticsServices,
  StatisticsServicesResponse,
} from "~/interfaces/provider/statistics/statistics.interface";

const authStore = useAuthStore();
const { userType } = storeToRefs(authStore);

const statisticsServicesData = ref<StatisticsServices | null>(null);
const DATE_FORMAT = "YYYY/MM/DD";

const date = ref(new Date());
const has_data = ref(true);
const loading = ref(true);

const lastMonthDate = computed(() => {
  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;

  if (month == 1) {
    return `${year - 1}/12/1`;
  }
  return `${year}/${month - 1}/1`;
});

const dataFrom = ref(lastMonthDate.value);
const dataTo = ref<string>(date.value.toString());
const seriesData = ref<number[]>([]);
const labelsData = ref<string[]>([]);
const service_orders_count = ref<number[]>([]);

const chart = ref(null);
const initial_colors = ref<string[]>([
  "#008ffb",
  "#00e396",
  "#feb019",
  "#ff4560",
  "#775dd0",
  "#04BFDA",
  "#FB67CA",
  "#9B88ED",
  "#FFA84A",
]);
const colors = ref<string[]>([]);
const calculateWidthOfOrders = (orderValue: number) => {
  if (!statisticsServicesData.value) return 0;

  const total = service_orders_count.value.reduce((prev, current) => {
    return (prev += current);
  });
  return (orderValue * 100) / total;
};

const chartOptions = computed(() => {
  return {
    chart: {
      type: "donut",
      width: "330",
    },
    legend: {
      position: "bottom",
    },
    series: seriesData.value,
    labels: labelsData.value,
    colors: colors.value,
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 330,
          },
        },
      },
    ],
  };
});
const fetchStatisticsServices = async () => {
  has_data.value = true;
  const df = moment(dataFrom.value).format(DATE_FORMAT);
  const dt = moment(dataTo.value).format(DATE_FORMAT);
  await useAppFetch<StatisticsServicesResponse>()
    [userType.value].eventGetStatisticsServices(df, dt)
    .then((response) => {
      statisticsServicesData.value = response.data;
      if (!response.data.services.list.length) {
        has_data.value = false;
      }
      response.data.services.list.forEach((item, index) => {
        seriesData.value.push(item.count);
        labelsData.value.push(item.name);
        if (index + 1 <= initial_colors.value.length) {
          colors.value.push(initial_colors.value[index]);
        } else {
          colors.value.push(getRandomColor());
        }
      });
      response.data.service_orders.forEach((item) => {
        service_orders_count.value.push(item.count);
      });
    })
    .catch((error) => {
      SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};

const filterData = async () => {
  seriesData.value = [];
  labelsData.value = [];
  await fetchStatisticsServices();
  if (chart.value) {
    // @ts-ignore
    chart.value.destroy();
  }
  // @ts-ignore
  chart.value = new ApexCharts(
    document.querySelector("#chart"),
    chartOptions.value
  );

  // @ts-ignore
  chart.value.render();
};

onMounted( () => {
  loading.value=true;
  filterData()
});

definePageMeta({ middleware: ["auth"] });
</script>

<style lang="scss">
.chart-border {
  border: 1px solid rgb(var(--v-theme-primary));
  .date-continer {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
  }
  .chart-wrap {
    width: 330px;
    height: 330px;
    margin: auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    .total-service {
      position: absolute;
      top: 47.5%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
  .series-item {
    .name {
      display: flex;
      gap: 0.5rem;
      // align-items: center;
      // font-size: 13px;

      .name-circle {
        width: 17.5px;
        height: 17.5px;
        border-radius: 50%;
        border: 2px solid red;
        margin-top: 5px;
      }
    }

    .value {
      width: 100%;
      padding: 0.5rem 1em;
      display: inline-block;
      font-size: 0.9rem;
      border-radius: 0.5rem;
    }
  }

  .orders-statistics-container {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    gap: 10px;

    .orders-box {
      position: relative;
      width: 100%;

      .order-progress-bar {
        height: 35px;
        background-color: #ffb30010;
        border-radius: 0.25em;
        display: flex;
        align-items: center;
        justify-content: end;
        padding-right: 15px;
        padding-left: 15px;
        position: relative;
        overflow: hidden;

        .distance {
          width: 20%;
          height: 100%;
          position: absolute;
          left: 0;
          background: linear-gradient(to right, #ffb300, #ffb30010);
        }
      }
    }
  }
}
.v-locale--is-rtl {
  .chart-border {
    .orders-statistics-container {
      .orders-box {
        .order-progress-bar {
          .distance {
            left: unset;
            right: 0;
            background: linear-gradient(to left, #ffb300, #ffb30010);
          }
        }
      }
    }
  }
}
.apexcharts-legend {
  display: none !important;
}

.dp__input {
  height: 40px;
  border: none;
  outline: none;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
  background: transparent;
  border-radius: 8px;
  color: #6a6a6a;
}
</style>
