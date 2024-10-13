<template>
  <v-container>
    <h2 class="text-primary mb-10">الاحصائيات</h2>
    <v-row>
      <v-col cols="12" md="6">
        <v-card
          rounded="xl"
          elevation="0"
          color="transparent"
          class="py-10 chart-border"
          height="100%"
        >
          <div class="date-continer mb-3">
            <v-row>
              <v-col cols="12" sm="6" class="d-flex ga-2 align-center">
                <label>من</label>
                <vue-date-picker v-model="dataFrom"> </vue-date-picker>
              </v-col>
              <v-col cols="12" sm="6" class="d-flex ga-2 align-center">
                <label>الي</label>
                <vue-date-picker v-model="dataTo"> </vue-date-picker>
              </v-col>
            </v-row>
          </div>
          <div
            id="chart"
            class="chart-container d-flex align-center justify-center"
          >
            <!-- <div class="total text-subtitle-1 text-center">
              total <br /><span>25 طلب</span>
            </div> -->
          </div>
          <div class="d-flex align-center justify-center mt-5">
            <v-row>
              <v-col
                cols="12"
                md="6"
                v-for="(item, index) in chartOptions.labels"
              >
                <div
                  class="series-item d-flex align-center justify-center flex-column"
                >
                  <span class="name"
                    ><span
                      class="name-circle"
                      :style="{ borderColor: chartOptions.colors[index] }"
                    ></span
                    >{{ item }}
                  </span>
                  <span
                    class="value d-flex align-center justify-center mt-3"
                    :style="{
                      backgroundColor: chartOptions.colors[index] + '18',
                      color: chartOptions.colors[index],
                    }"
                  >
                    {{ chartOptions.series[index] }}
                  </span>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6">
        <v-card
          rounded="xl"
          elevation="0"
          color="transparent"
          class="chart-border py-10 px-5"
        >
          <div class="orders-statistics-container">
            <span
              class="orders-box text-body-2 text-md-body-1"
              :style="{ width: calculateWidthOfOrders(ordersValues[0]) + '%' }"
              >طلبات جاريه <span>{{ ordersValues[0] }}</span></span
            >
            <span
              class="orders-box text-body-2 text-md-body-1"
              :style="{ width: calculateWidthOfOrders(ordersValues[1]) + '%' }"
              >طلبات مكتمله <span>{{ ordersValues[1] }}</span></span
            >
            <span
              class="orders-box text-body-2 text-md-body-1"
              :style="{ width: calculateWidthOfOrders(ordersValues[2]) + '%' }"
              >طلبات مجدوله <span>{{ ordersValues[2] }}</span></span
            >
            <span
              class="orders-box text-body-2 text-md-body-1"
              :style="{ width: calculateWidthOfOrders(ordersValues[3]) + '%' }"
              >طلبات ملغاه <span>{{ ordersValues[3] }}</span></span
            >
            <span
              class="orders-box text-body-2 text-md-body-1"
              :style="{ width: calculateWidthOfOrders(ordersValues[4]) + '%' }"
              >طلبات محفوظه <span>{{ ordersValues[4] }}</span></span
            >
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
  StatisticsServices,
  StatisticsServicesResponse,
} from "~/interfaces/provider/statistics/statistics.interface";

const ordersValues = [90, 70, 60, 40, 80];
const statisticsServicesData = ref<StatisticsServices | null>(null);
const DATE_FORMAT = "YYYY/MM/DD";

const dataFrom = ref<string>("2024-6-1");
const dataTo = ref<string>("2024-9-2");
const SeriesData = ref<number[]>([]);
const LabelsData = ref<string[]>([]);

const calculateWidthOfOrders = (orderValue: number) => {
  return (orderValue * 100) / 100;
};

const chartOptions = {
  chart: {
    type: "donut",
    width: "330",
  },
  legend: {
    position: "bottom",
  },
  series: SeriesData.value,
  labels: LabelsData.value,
  colors: [
    "#008ffb",
    "#00e396",
    "#feb019",
    "#ff4560",
    "#775dd0",
    "#04BFDA",
    "#FB67CA",
    "#9B88ED",
    "#FFA84A",
  ],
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
const fetchStatisticsServices = async () => {
  const df = moment(dataFrom.value).format(DATE_FORMAT);
  const dt = moment(dataTo.value).format(DATE_FORMAT);
  await useAppFetch<StatisticsServicesResponse>()
    .provider.eventGetStatisticsServices(df, dt)
    .then((Response) => {
      statisticsServicesData.value = Response.data;
      Response.data.services.forEach((item) => {
        SeriesData.value.push(item.count);
        LabelsData.value.push(item.name);
      });
    })
    .catch((error) => {
      SET_ERROR(error);
    });
};
watch(
  dataFrom,
  (newValue) => {
    SeriesData.value = [];
    LabelsData.value = [];
    fetchStatisticsServices();
  },
  { deep: true }
);
watch(
  dataTo,
  (newValue) => {
    SeriesData.value = [];
    LabelsData.value = [];
    fetchStatisticsServices();
  },
  { deep: true }
);

onMounted(() => {
  fetchStatisticsServices();
  //@ts-ignore
  const chart = new ApexCharts(document.querySelector("#chart"), chartOptions);

  chart.render();
});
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

  .chart-conatiner {
    position: relative;
    width: 100%;
    height: 100%;

    .total {
      position: absolute;
      top: 38%;
      left: 45%;

      @include media-breakpoint-up(xs) {
        top: 36%;
        left: 42%;
      }

      @include media-breakpoint-up(sm) {
        top: 36%;
        left: 46%;
      }

      @include media-breakpoint-up(lg) {
        top: 38%;
        left: 46%;
      }
      @include media-breakpoint-up(xl) {
        top: 38%;
        left: 45%;
      }
    }
  }
  .series-item {
    .name {
      display: flex;
      gap: 4px;
      align-items: center;
      // font-size: 13px;

      .name-circle {
        width: 17.5px;
        height: 17.5px;
        border-radius: 50%;
        border: 2px solid red;
        margin-top: 2px;
      }
    }

    .value {
      padding: 0.05rem 1em;
      display: inline-block;
      font-size: 0.9rem;
      border-radius: 0.25rem;
    }
  }

  .orders-statistics-container {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    .orders-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-right: 15px;
      padding-left: 15px;
      width: 100%;
      height: 45px;
      background: linear-gradient(to right, #ffb30010, #ffb300);
      border-radius: 0.4em;
      margin-bottom: 20px;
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
