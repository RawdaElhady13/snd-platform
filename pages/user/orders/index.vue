<script setup>
const type = ref("جاريه");
const changeOrderType = (ordertype) => {
  type.value = ordertype;
};
</script>

<template>
  <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
    <v-container class="mt-5">
      <v-row>
        <v-col cols="12" lg="10" class="mx-auto">
          <v-card
            elevation="0"
            rounded="pill"
            class="tabs-wrap custom-elevation overflow-auto d-flex align-center justify-space-between ga-2 pa-2"
          >
            <v-btn
              :width="$vuetify.display.mobile ? '' : '100px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === 'جاريه' ? 'text-md-h5 text-white pb-2' : 'text-sm-h6'
              "
              :color="type === 'جاريه' ? 'primary' : 'transparent'"
              @click="changeOrderType('جاريه')"
            >
              جاريه
            </v-btn>
            <v-btn
              :width="$vuetify.display.mobile ? '' : '100px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === 'مكتمله' ? 'text-md-h5 text-white pb-2' : 'text-sm-h6'
              "
              :color="type === 'مكتمله' ? 'primary' : 'transparent'"
              @click="changeOrderType('مكتمله')"
            >
              مكتمله
            </v-btn>
            <v-btn
              :width="$vuetify.display.mobile ? '' : '100px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === 'مجدوله' ? 'text-md-h5 text-white pb-2' : 'text-sm-h6'
              "
              :color="type === 'مجدوله' ? 'primary' : 'transparent'"
              @click="changeOrderType('مجدوله')"
            >
              مجدوله
            </v-btn>
            <v-btn
              :width="$vuetify.display.mobile ? '' : '100px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === 'ملغاه' ? 'text-md-h5 text-white pb-2' : 'text-sm-h6'
              "
              :color="type === 'ملغاه' ? 'primary' : 'transparent'"
              @click="changeOrderType('ملغاه')"
            >
              ملغاه
            </v-btn>
            <v-btn
              :width="$vuetify.display.mobile ? '' : '100px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === 'محفوظه' ? 'text-md-h5 text-white pb-2' : 'text-sm-h6'
              "
              :color="type === 'محفوظه' ? 'primary' : 'transparent'"
              @click="changeOrderType('محفوظه')"
            >
              محفوظه
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
      <user-orders-listing-Pending-order-listing
        class="mt-16"
        v-if="type === 'جاريه'"
      />
      <user-orders-listing-completed-order-listing
        class="mt-16"
        v-if="type === 'مكتمله'"
      />
      <user-orders-listing-canceled-order-listing
        class="mt-16"
        v-if="type === 'ملغاه'"
      />
    </v-container>
  </v-sheet>
</template>

<style lang="scss" scoped>
.custom-elevation {
    box-shadow: 0 2px 5px #00000021 !important;
}
</style>
