<template>
    <v-container>
      <h2 class="text-primary mb-10">الاحصائيات</h2>
      <v-row>
        <v-col cols="12" md="6">
          <div class="py-10 chart-border rounded-xl" height="100%">
            <div class="date-continer mb-3 px-16">
              <v-row>
                <v-col cols="12" sm="6">
                  <label class="text-primary">{{ $t('from') }}</label>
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
                  <label class="text-primary">{{ $t('to') }}</label>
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
               <div
                id="chart"
                 class="chart-container d-flex align-center justify-center"
                >
              </div>
              <span class="total-service text-subtitle-1 text-center">
                 total
                  <br />
                  <span>{{ statisticsServicesData?.services.total_services_count }} طلب</span>
              </span>
              <div class="d-flex align-center justify-center mt-5 px-5">
                <v-row>
                  <v-col
                  cols="12"
                  sm="6"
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
            </div>
            <div v-if="!has_data" class="d-flex align-center justify-center text-primary text-h5 py-16">
                لا توجد بيانات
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
                <span> {{ item.name }} </span>
                <span
                  class=" text-caption text-no-wrap text-md-body-2 mt-1"
                  :class="$vuetify.locale.isRtl ? 'order-progress-bar-right' : 'order-progress-bar-left'"
                  :style="{
                    minWidth: '10%',
                    width:
                      calculateWidthOfOrders(item.count) > 100
                        ? 100 + '%'
                        : calculateWidthOfOrders(item.count) + '%',
                  }"
                >
                  <span>{{ item.count }}</span>
                </span>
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
  const {userType} =storeToRefs(authStore) 

  const statisticsServicesData = ref<StatisticsServices | null>(null);
  const DATE_FORMAT = "YYYY/MM/DD";
  
  const date = ref(new Date());
  const has_data = ref(true);
  
  const lastMonthDate =  computed (()=>{
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
  
    if (month == 1) {
      return `${year - 1}/12/1`
    }
    return `${year}/${month - 1}/1`
  })
  
  const dataFrom = ref(lastMonthDate.value);
  const dataTo = ref<string>(date.value.toString());
  const seriesData = ref<number[]>([]);
  const labelsData = ref<string[]>([]);
  const service_orders_count = ref<number[]>([]);
  
  const chart = ref(null);
  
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
  });
  const fetchStatisticsServices = async () => {
    has_data.value= true;
    const df = moment(dataFrom.value).format(DATE_FORMAT);
    const dt = moment(dataTo.value).format(DATE_FORMAT);
    await useAppFetch<StatisticsServicesResponse>()[userType.value].eventGetStatisticsServices(df, dt)
      .then((response) => {
        statisticsServicesData.value = response.data;
        if(!response.data.services.list.length){
           has_data.value=false;
        }
        response.data.services.list.forEach((item) => {
          seriesData.value.push(item.count);
          labelsData.value.push(item.name);
        });
        response.data.service_orders.forEach((item) => {
          service_orders_count.value.push(item.count);
        });
  
  
        if (chart.value) {
          chart.value.destroy();
        }
  
        chart.value = new ApexCharts(
          document.querySelector("#chart"),
          chartOptions.value
        );
        console.log(chart.value);
  
        chart.value.render();
      })
      .catch((error) => {
        SET_ERROR(error);
      });
  };
  
  const filterData = () => {
    seriesData.value = [];
    labelsData.value = [];
    fetchStatisticsServices();
  };
  
  onMounted(() => {
    fetchStatisticsServices();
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
    #chart , .chart-conatiner {
      position: relative;
      width: 100%;
      height: 100%;
  
    }
    .total-service {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
  
      // @include media-breakpoint-up(xs) {
      //   top: 26%;
      //   left: 50%;
      // }
  
      // @include media-breakpoint-up(sm) {
      //   top: 27%;
      //   left: 50%;
      // }
      // @include media-breakpoint-up(md) {
      //   top: 27%;
      //   left: 50%;
      // }
  
      // @include media-breakpoint-up(lg) {
      //   top: 37%;
      //     left: 69%;
      // }
      // @include media-breakpoint-up(xl) {
      //   top: 38%;
      //   left: 66%;
      // }
    }
    .series-item {
      .name {
        display: flex;
        gap: 0.5rem;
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
        height: 60px;
        .order-progress-bar-right {
          height: 55%;
          position: absolute;
          background: linear-gradient(to right, #ffb30010, #ffb300);
          border-radius: 0.4em;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: end;
          padding-right: 15px;
          padding-left: 15px;
        }
        .order-progress-bar-left{
          height: 55%;
          position: absolute;
    
          border-radius: 0.4em;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: end;
          padding-right: 15px;
          padding-left: 15px;
          background: linear-gradient(to left, #ffb30010, #ffb300);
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
  