<script setup>
const type = ref("in_progress_live");
const changeOrderType = (ordertype) => {
  type.value = ordertype;
};

const tabs = {
  1: {
    name: "جاريه",
    slug: "in_progress_live",
  },
  2: {
    name: "مكتمله",
    slug: "complete",
  },
  3: {
    name: "ملغاه",
    slug: "in_progress",
  },
  4: {
    name: "مجدوله",
    slug: "canceled",
  },
  5: {
    name: "محفوظه",
    slug: "saved",
  },
  6: {
    name: "عطاءات",
    slug: "pending",
  },
};

definePageMeta({
  middleware: "auth",
});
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

          <template v-for="tab in tabs">
            <v-btn
              :width="$vuetify.display.mobile ? '' : '125px'"
              :size="$vuetify.display.mobile ? 'small' : 'x-large'"
              rounded="pill"
              :class="
                type === `${tab.slug}`
                  ? 'text-md-h5 text-white pb-1'
                  : 'text-sm-h6'
              "
              :color="type === `${tab.slug}` ? 'primary' : 'transparent'"
              @click="changeOrderType(`${tab.slug}`)"
            >
              {{ tab.name }}
            </v-btn>
          </template>
          </v-card>
        </v-col>
      </v-row>

      <user-orders-listing-in-progress-live-order-listing
        class="mt-16"
        v-if="type === 'in_progress_live'"
      />
      <user-orders-listing-complete-order-listing
        class="mt-16"
        v-if="type === 'complete'"
      />
      <user-orders-listing-canceled-order-listing
        class="mt-16"
        v-if="type === 'canceled'"
      />
      <UserOrdersListingSavedOrderListing
        class="mt-16"
        v-if="type === 'saved'"
      />
      <UserOrdersListingInProgressOrderListing
        class="mt-16"
        v-if="type === 'in_progress'"
      />
      <UserOrdersListingPendingOrderListing
        class="mt-16"
        v-if="type === 'pending'"
      />
    </v-container>
  </v-sheet>
</template>

<style lang="scss" scoped>
.custom-elevation {
  box-shadow: 0 2px 5px #00000021 !important;
}
</style>
