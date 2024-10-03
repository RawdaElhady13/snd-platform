<script setup lang="ts">
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";
import type { UserOrder } from "~/interfaces/user/orders/order.interface";
import { heros } from "~/core/manager/AssetsManager";
import { UserRoutes } from "~/core/manager/RoutesManager";

const props = defineProps(["status"]);

// const status = ref("canceled");
const page = ref(1);
const orders = ref<ResponseData<UserOrder> | null>(null);
const sharedStore = useSharedStore();
const loading = ref(true);
const ratingLoading = ref<boolean[]>([])
const rating = ref(1);
const textInput = ref(null);
const rateDialog = ref<boolean[]>([])

const fetchOrdersListing = () => {
  loading.value = true;
  useAppFetch<ResponseData<UserOrder>>()
    .user.eventGetOrders(props.status, "all", page.value)
    .then((response) => {
      // has list
      if (orders.value) {
        orders.value.data.push(...response.data);
        orders.value.meta = response.meta;
        response.data.forEach(()=> {
          rateDialog.value.push(false)
        
      });
        return;
      }
      response.data.forEach(()=> {
          rateDialog.value.push(false)
        
      });
      

      // first time
      orders.value = response;
    })
    .catch((error) => {
      sharedStore.SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    });
};



const addRating = (id: string,index:number) => {
  ratingLoading.value[index] = true;

  const fd = new FormData();
  fd.append("rate", rating.value.toString());
  if (textInput.value) {
    fd.append("comment", textInput.value);
  }

  useAppFetch<ResponseWithValue<string>>()
    .user.eventAddRating(id.toString(), fd)
    .then((response) => {
      rateDialog.value[index]=false
      notifyAlert("success", response.meta.message);
    })
    .catch((error) => {
      SET_ERROR(error);
    })
    .finally(() => {
      ratingLoading.value[index] = false;
    });
};
const openDialog=(index: number)=>{
  rateDialog.value[index]=true
}





const loadMoreHandler = () => {
  if (!orders.value) return;

  // increament page value
  page.value++;

  // check if max page number is >= last_page set last_page value to current page
  if (orders.value.meta.current_page >= orders.value.meta.last_page) {
    page.value = orders.value.meta.last_page;
    return;
  }

  // fetch data of new page
  fetchOrdersListing();
};
const handleOpenCardDetails = (order: UserOrder) => {
  if (props.status === "pending") {
    goTo(UserRoutes.orderOffers + order.id);
  } else {
    goTo(
      UserRoutes.orderDetails.replace(
        "__order_id__",
        order.id.toString()
      )
    );
  }
};

onMounted(() => {
  fetchOrdersListing();
});
</script>
<template>
  <v-sheet color="transparent" class="py-16">
    <v-row v-if="loading">
      <template v-for="i in 8">
        <v-col cols="12" sm="6" md="4" lg="3">
          <v-skeleton-loader class="border" type="image, article"></v-skeleton-loader>
        </v-col>
      </template>
    </v-row>

    <v-row v-if="orders">
      <v-col cols="12" md="4" lg="3" sm="6" v-for="(order, index) in orders?.data" :key="index">
        <BaseOrderVerticalCard @card-action="handleOpenCardDetails(order)" :status="status" :date="order.created_at"
          :name="order.service.name" :id="order.uid" :bids_count="order.bids_count" :image="order.service.icon_path"
          :order="order">
          <template v-if="props.status === 'completed'">
            <div class="text-center mt-3 w-100">
              <base-gradient-btn @click="openDialog(index)" :loading="ratingLoading[index]" :disabled="ratingLoading[index]" height="40px"
                block width="100%">
                {{ $t('evaluation') }}
              </base-gradient-btn>
              <v-dialog v-model="rateDialog[index]" width="auto">
                <v-card class="d-flex align-center flex-column pa-10" rounded="lg">
                  <h5 class="text-h5">{{ $t('evaluationn') }}</h5>
                  <v-rating hover v-model="rating" active-color="primary" color="grey-lighten-1" class="mt-6 mb-6"
                    size="30" empty-icon="mdi-star"></v-rating>
                  <div class="d-flex flex-column">
                    <v-text-field :placeholder="$t('add_comment')" v-model="textInput" class="mt-2"
                      variant="solo-filled" type="text" density="compact">
                    </v-text-field>
                    <base-gradient-btn @click="addRating(order.id.toString(),index)" min-width="325px" height="40"
                    :loading="ratingLoading[index]" :disabled="ratingLoading[index]">
                      {{ $t('confirm') }}
                    </base-gradient-btn>
                  </div>
                </v-card>
              </v-dialog>
            </div>
          </template>
        </BaseOrderVerticalCard>
      </v-col>
    </v-row>

    <div v-if="orders && orders.meta.current_page < orders.meta.last_page" class="mt-16 d-flex justify-center">
      <v-btn class="load-more text-white" @click="loadMoreHandler" color="primary" rounded="lg" width="175px"
        height="50">{{
          $t('load_more') }}</v-btn>
    </div>
  </v-sheet>
  <v-sheet v-if="orders && !!!orders.data.length" color="transparent" class="py-16">
    <div class="d-flex align-center justify-center flex-column">
      <v-sheet color="transparent" width="100%" max-width="600" :height="$vuetify.display.smAndDown ? '400' : '600'">
        <v-img :src="heros.hero_11" width="100%" height="100%" contain> </v-img>
      </v-sheet>
      <BaseGradientBtn :ripple="false"> {{ $t('no_requests') }} </BaseGradientBtn>
    </div>
  </v-sheet>
</template>

<style lang="scss" scoped></style>
