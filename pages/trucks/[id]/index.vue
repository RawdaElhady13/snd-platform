<script setup lang="ts">
import { ProviderRoutes } from "~/core/manager/RoutesManager";
import type { Option } from "~/interfaces/provider/orders/order.interface";
import type {
  TruckDetails,
  TruckDetailsList,
} from "~/interfaces/provider/Trucks/details.interface";
import type { TruckOption } from "~/interfaces/provider/Trucks/truck.interface";
import type { ResponseData } from "~/interfaces/response/response.interface";
import type {
  OrderOption,
  OrderOptionsResponse,
} from "~/interfaces/user/orders/orderOptions.interface";
import vuetify from "~/plugins/vuetify";
const route = useRoute();
const truckDetailsOptions = ref<TruckDetails | null>(null);
const truckOptions = ref<OrderOption[]>([]);
const truckFormDataList = ref<TruckFormData[]>([]);
const makeOrderStore = useMakeOrderStore()
const { t } = useI18n();
const { savedSelectImageComponentsData } = storeToRefs(makeOrderStore)
type TruckFormData = {
  option: OrderOption;
  value: null;
};
const loading = ref(true);
const updateForm = ref(null)

const fetchTrucksOption = () => {
  useAppFetch<OrderOptionsResponse>()
    .provider.eventGetTruckOptions(route.query.service_id)
    .then((response) => {
      console.log(response)
      truckOptions.value = response.data;
      truckOptions.value.forEach((item) => {
        const obj = {
          option: item,
          value: null,
        };

        truckFormDataList.value.push(obj);
      });
      fetchTruckDetails();
    }).finally(() => {
      loading.value = false
    });
};

const fetchTruckDetails = () => {
  useAppFetch<ResponseData<TruckDetails>>()
    .provider.eventGetDetailsOfTruck(route.params.id.toString(), route.query.service_id)
    .then((response) => {
      savedSelectImageComponentsData.value = {}
      console.log(route.params.id.toString())
      truckDetailsOptions.value = response.data[0];
      const ids = truckFormDataList.value.map((item) => item.option.id);
      const arr = [];
      for (const [i, data] of truckDetailsOptions.value.options.entries()) {
        if (data.type == "multi_image" || data.type == "image") {
          arr.push(data.native_value);
          //@ts-ignore
          truckFormDataList.value[ids.indexOf(data.id)].value = [...arr];
          continue;
        }
        if (data.type == "select") {
          console.log('im here')
          truckFormDataList.value[ids.indexOf(data.id)].value = data.values.length ? data.values[0].id : null;
          continue;
        }

        if (data.type === "multicheckbox") {
          truckFormDataList.value[ids.indexOf(data.id)].value = [
            ...data.values.map((item) => item.id),
          ];
          continue;
        }

        if (data.type === "multiselect") {
          truckFormDataList.value[ids.indexOf(data.id)].value = [...data.values];
          continue;
        }
        //@ts-ignore
        truckFormDataList.value[ids.indexOf(data.id)].value = data.native_value;
      }
    });
};

const getItemValues = (orderOption: OrderOption) => {
  if (
    orderOption.type === "select" ||
    orderOption.type === "multiselect" ||
    orderOption.type === "collected_or_paid" ||
    orderOption.type === "multicheckbox"
  ) {
    return orderOption.values;
  }

  return undefined;
};
onMounted(() => {
  fetchTrucksOption();
});

const getItemImages = (orderOption: OrderOption, value: string[]) => {
  if (orderOption.type === "image" || orderOption.type === "multi_image") {
    return value;
  }

  return undefined;
};



const getItemFiles = (orderOption: OrderOption, value: string[]) => {
  if (orderOption.type === "file" || orderOption.type === "multi_file") {
    return value;
  }

  return undefined;
};





const submit = async () => {

  if (!updateForm.value) return
  //@ts-ignore
  const { valid } = await updateForm.value.validate()
  if (!valid) return
  console.log('innnnn')
  loading.value = true;
  const fd = new FormData()
  if (!truckDetailsOptions.value) return
  fd.append("service_id", route.query.service_id);

  for (const [i, data] of truckFormDataList.value.entries()) {

    if (!data.value || (Array.isArray(data.value) && !data.value.length)) continue;

    fd.append(`service_options[${i}][option_id]`, data.option.id.toString());

    if (Array.isArray(data.value) && (data.option.type === 'multicheckbox')) {
      data.value.forEach((item, index) => {
        fd.append(`service_options[${i}][option_values][${index}][option_value_id]`, item);
      });
      continue;
    }
    if (Array.isArray(data.value) && (data.option.type === 'multiselect')) {
      data.value.forEach((item, index) => {
        fd.append(`service_options[${i}][option_values][${index}][option_value_id]`, item.id);
        fd.append(`service_options[${i}][option_values][${index}][quantity]`, item.quantity);
      });
      continue;
    }
    if (data.option.type === 'select') {
      fd.append(`service_options[${i}][option_values][0][option_value_id]`, data.value);
      continue;
    }


    if (Array.isArray(data.value) && (data.option.type === 'multi_image' || data.option.type === 'image')) {
      data.value.forEach((item, index) => {
        fd.append(`service_options[${i}][native_value][${index}]`, item);
      });
      continue;
    }
    if (Array.isArray(data.value) && (data.option.type === 'file')) {
      data.value.forEach((item, index) => {
        fd.append(`service_options[${i}][native_value][${index}]`, item);
      });
      fd.append(`service_options[${i}][type]`, data.option.type);
      continue;
    }

    if (data.option.type === "location") {
      fd.append(`service_options[${i}][native_value]`, JSON.stringify(data.value));
      continue;
    }


    fd.append(`service_options[${i}][native_value]`, data.value);
  }

  useAppFetch<TruckDetails>().provider.eventUpdateTruck(fd, route.params.id.toString()).then((response) => {
    notifyAlert('success', t('truck_message'))
  }).finally(() => {
    loading.value = false
  })
}
</script>


<template>
  <v-sheet class="py-16" width="100%" color="transparent">
    <v-container>
      <div v-if="!loading" class="font-weight-bold mb-10 mt-16 d-flex align-center ga-1">
        <NuxtLink class="text-brand-color-text-default "
          :to="{ path: (ProviderRoutes.profile), query: { type: 'trucks', service_id: route.query.service_id } }">{{
            truckDetailsOptions?.service.name }}</NuxtLink>
        <v-icon color="primary" v-if="$vuetify.locale.isRtl">mdi-chevron-left</v-icon>
        <v-icon color="primary" v-else>mdi-chevron-right</v-icon>
        <!-- <NuxtLink class="text-brand-color-text-default " :to="ProviderRoutes.truckDetails.replace('__id__',route.query.service_id)">{{
          truckDetailsOptions?.options[0].native_value }}</NuxtLink> -->
        <p class="text-brand-color-text-default ">{{ 
          truckDetailsOptions?.options[0].native_value }}</p>
      </div>
      <v-card v-if="!loading" class="details-card px-10 py-16" variant="outlined" rounded="lg">
        <v-form ref="updateForm" @submit.prevent="submit">
          <v-row>
            <template v-for="(item, index) in truckOptions" :key="index">
              <v-col cols="12" sm="6">
                <component :is="dynamicTextFieldComponent(item)" :placeholder="item.placeholder" :label="item.name"
                  :orderOptionValue="item" :display-images="getItemImages(item, truckFormDataList[index].value)"
                  :display-files="getItemFiles(item, truckFormDataList[index].value)" :items="getItemValues(item)"
                  v-model="truckFormDataList[index].value" :required="item.is_required"
                  :isMultiple="item.type === 'multi_image' ? true : undefined">
                </component>

              </v-col>
            </template>
          </v-row>
          <v-col cols="12" md="6" class="mx-auto">
            <v-btn height="45" rounded="lg" class="mt-10 text-surface" color="primary" type="submit" :loading="loading"
              block>
              ارسال</v-btn>
          </v-col>
        </v-form>
      </v-card>
      <div v-if="loading" class="d-flex align-center justify-center my-16">
        <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
      </div>
    </v-container>
  </v-sheet>
</template>



<style scoped>
.details-card {
  border: 1px solid rgb(var(--v-theme-primary));
  border-radius: 1em;
}
</style>