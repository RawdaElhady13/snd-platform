<template>
  <v-container>
    <div class="chart-conatiner d-flex justify-start align-center flex-column">
      <div id="chart">
        <div class="total text-h6 text-center">
          total <br /><span>25 طلب</span>
        </div>
        <apexchart
          type="donut"
          width="380"
          :options="chartOptions"
          :series="series"
        >
    
    </apexchart>
        <div class="labels-box"  >
              <span v-for="(item,index) in chartOptions.labels">{{ item }} </span>
        </div>
        <div class="series-box">
          <span v-for="(item,index) in series" :color="colors[index]" class="ml-10">{{ item }}</span>
        </div>
        
      </div>
    </div>
  </v-container>
</template>

<script setup lang="ts">
const series = [44, 55, 41, 17];
const colors = ['#008ffb','#00e396','#feb019','#ff4560','#775dd0']

const chartOptions = {
  chart: {
    type: "donut",
    width: "350",
  },
  legend: {
    position: "bottom",
  },
  labels: ["Apple", "Mango", "Orange", "Watermelon"],
  responsive: [
    {
      breakpoint: 480,
      options: {
        chart: {
          width: 380,
        },
      },
    },
  ],
};
</script>

<style lang="scss">
.chart-conatiner {
  position: relative;
  width: 100%;
  height: 100%;
  .total {
    position: absolute;
    top: 35%;
    left: 47%;

    @include media-breakpoint-up(xs) {
      top: 36%;
      left: 40%;
    }
    @include media-breakpoint-up(sm) {
      top: 36%;
      left: 46%;
    }
    @include media-breakpoint-up(lg) {
      top: 35%;
      left: 47%;
    }
  }
  .labels-box{
    display: flex;
    align-items: center;
    justify-content: space-around;
    flex-direction: row;
    .circle{
        display: flex;
        
        width: 16px;
        height: 16px;
        border-radius: 50%;
        
    }
  }
  .series-box {
    display: flex;
    align-items: center;
    justify-content: space-around;


  }
}

.apexcharts-legend {
  display: none !important;
}
</style>
