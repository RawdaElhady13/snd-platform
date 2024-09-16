<template>
  <v-sheet width="100%" min-height="100vh" class="py-16" color="trasparent">
    <v-container>
      <v-row>
        <v-col cols="12" md="4" sm="6">
          <v-dialog max-width="500">
            <template v-slot:activator="{ props: activatorProps }">
              <v-card
                v-bind="activatorProps"
                theme="light"
                elevation="0"
                min-height="140"
                height="100%"
                rounded="lg"
                color="primary"
                class="d-flex flex-column align-center justify-center"
              >
                <v-icon size="35" color="white">mdi mdi-plus-box</v-icon>
                <p class="text-white">{{ $t("add_service") }}</p>
              </v-card>
            </template>

            <template v-slot:default="{ isActive }">
              <v-card class="py-16 px-13" max-width="600">
                <v-row>
                  <v-col cols="12" md="6">
                    <p class="mb-3">الخدمه الرئيسية</p>

                    <v-select variant="solo-filled"> </v-select>
                  </v-col>
                  <v-col cols="12" md="6">
                    <p class="mb-3">الخدمه الفرعية</p>
                    <v-select
                      :items="providerServices"
                      item-title="name"
                      variant="solo-filled"
                    >
                    </v-select>
                  </v-col>
                  <v-col cols="12" md="6" class="mx-auto">
                    <v-btn
                      height="45"
                      block
                      color="primary"
                      class="text-surface"
                      rounded="lg"
                      >اضافة</v-btn
                    >
                  </v-col>
                </v-row>
              </v-card>
            </template>
          </v-dialog>
        </v-col>
        <v-col
          cols="12"
          md="4"
          sm="6"
          v-for="(item, index) in providerServices"
          :key="index"
        >
          <v-card rounded="lg" variant="outlined" color="primary" class="pa-1">
            <div
              class="font-weight-medium text-brand-color-text-default text-start pa-2"
            >
              <div class="d-flex justify-end">
                <BaseConfirmActionDialog
                  @confirm="deleteService(item.id.toString(), index)"
                  v-model="dialog[index]"
                  :dialog="dialog[index]"
                  :loading="loading"
                >
                  <template v-slot="activatorProps">
                    <v-icon
                      v-bind="activatorProps"
                      class="cursor-pointer"
                      color="red"
                      size="25"
                    >
                      mdi-trash-can-outline</v-icon
                    >
                  </template>
                </BaseConfirmActionDialog>
              </div>

              <!-- <p class="font-weight-bold truncate pe-7">{{ item.title }}</p>
                                <p class="truncate pe-7">{{ item.body }}</p>
                                <div class="d-flex align-center justify-space-between">
                                    <p class="text-green text-end my-4 ">{{ $t('status_ticket') }} {{ item.status }}</p>
                                    <div class="d-flex ga-2 align-center">
                                        <span v-if="!!item.messages.length">{{ item.messages.length }}</span>
                                        <v-icon v-if="!!item.messages.length" size="22"
                                            color="grey">mdi-message-text</v-icon>
                                    </div> -->
              <div class="d-flex ga-6 align-center">
                <v-sheet width="100">
                  <v-img height="100" :src="item.icon_path"></v-img>
                </v-sheet>
                <div class="d-flex flex-column ga-2">
                  <p class="font-weight-bold">{{ item.name }}</p>
                  <p class="text-primary">{{ item.service_provider_status }}</p>
                </div>
              </div>

              <!-- </div> -->
            </div>
          </v-card>
        </v-col>
        <v-col v-if="loading" cols="12" md="4" sm="6" v-for="index in 10">
          <v-card elevation="0" variant="outlined" color="primary" height="130">
            <v-skeleton-loader
              class="mx-auto border"
              type="image"
            ></v-skeleton-loader>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import type { Service } from "~/interfaces/provider/orders/order.interface";
import type {
  ProviderService,
  ServiceListResponse,
} from "~/interfaces/provider/services-list/servicesList.interface";
import type { ResponseWithValue } from "~/interfaces/response/response.interface";
import serviceProviders from "~/middleware/serviceProviders";
import sndProvider from "~/middleware/sndProvider";

const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const loading = ref(true);
const route = useRoute();
const dialog = ref<boolean[]>([]);
const providerServices = ref<ProviderService[]>([]);

const fetchAllChildServices = () => {
  loading.value = true;
  useAppFetch<ServiceListResponse>()
    .provider.eventGetServices()
    .then((response) => {
      providerServices.value = response.data;
      response.data.forEach((serviceItem, index) => {
        dialog.value.push(false);
      });
      loading.value = false;
    })
    .finally(() => {
      loading.value = false;
    });
};
const childServices=ref<ProviderService | null>(null)
const fetchChildService = (id: string) => {
  useAppFetch<ResponseWithValue<ProviderService>>()
    .provider.eventShowChildServices(id)
    .then((response) => {
      childServices.value=response.data

    });
};

const deleteService = (id: string, index: number) => {
  useAppFetch<ResponseWithValue<ProviderService>>()
    .provider.eventDeleteService(id)
    .then((response) => {
      console.log(response);
      notifyAlert("success", response.meta.message);
      providerServices.value.splice(index, 1);
      dialog.value[index] = false;
    });
};

onMounted(() => {
  fetchAllChildServices();
});

const openTicketDetails = (id: number) => {
  // goTo(SharedRoutes.ticketDetails.replace('__ticket_id__', id.toString()))
};
</script>

<style scoped></style>