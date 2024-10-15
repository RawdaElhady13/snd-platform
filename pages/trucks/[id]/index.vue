<script setup lang="ts">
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
const route = useRoute();
const truckDetailsOptions = ref<TruckDetails | null>(null);
const truckOptions = ref<OrderOption[]>([]);
const truckFormDataList = ref<TruckFormData[]>([]);
type TruckFormData = {
  option: OrderOption;
  value: null;
};
const loading = ref(false);

const fetchTrucksOption = () => {
  useAppFetch<OrderOptionsResponse>()
    .provider.eventGetTruckOptions(route.params.id.toString())
    .then((response) => {
      truckOptions.value = response.data;
      response.data.forEach((item) => {
        const obj = {
          option: item,
          value: null,
        };

        truckFormDataList.value.push(obj);
      });
    });
};

const fetchTruckDetails = () => {
  useAppFetch<ResponseData<TruckDetails>>()
    .provider.eventGetDetailsOfTruck(route.params.id.toString())
    .then((response) => {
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
        if (data.type =="select") {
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

        if (data.type === "multiselect") 
        {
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
  fetchTruckDetails();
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
</script>


<template>
  <v-sheet class="py-16" color="transparent">
    <v-container>
      <v-row>
        <template v-for="(item, index) in truckOptions" :key="index">
          <v-col cols="12" md="6" >
            <component
              :is="dynamicTextFieldComponent(item)"
              :placeholder="item.placeholder"
              :label="item.name"
              :orderOptionValue="item"
               :display-images="getItemImages(item, truckFormDataList[index].value)"
                :display-files="getItemFiles(item, truckFormDataList[index].value)"
              :items="getItemValues(item)"
              v-model="truckFormDataList[index].value"
              :required="item.is_required"
              :isMultiple="item.type === 'multi_image' ? true : undefined"
            >
            </component>
          </v-col>
        </template>
        <v-col cols="12" md="6" class="mx-auto">
          <v-btn
            height="45"
            rounded="lg"
            class="text-surface"
            color="primary"
            type="submit"
            :loading="loading"
            block
          >
            ارسال</v-btn
          >
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>



<style scoped></style>