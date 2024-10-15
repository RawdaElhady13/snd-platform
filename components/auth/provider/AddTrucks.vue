<template>
    <v-row>
        <v-col cols="12" md="3" sm="6">
            <v-menu max-height="300">
                <template v-slot:activator="{ props }">
                    <!-- <v-btn append-icon="mdi-lock" rounded="lg" height="45" block color="" class="serviceDropDown" variant="outlined"
                        v-bind="props">
                        {{ selectedItem ? selectedItem.name : 'select sub service' }}
                    </v-btn> -->
                    <div v-bind="props" class="serviceDropDown">

                        <span>{{ selectedItem ? selectedItem.name : 'Select Sub Service' }}</span>
                        <span class="mdi mdi-chevron-down service-arrow" color="primary"></span>
                    </div>
                </template>
                <v-list>
                    <v-list-item @click="handleChangeSubService(item)" v-for="(item, index) in subService" :key="index"
                        :value="index">
                        <v-list-item-title>{{ item.name }}</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-menu>

        </v-col>
    </v-row>
    <v-row>
        <v-col cols="12" md="3" sm="6">
            <v-card @click="$router.push({path: '/trucks/add', query: {service_id: selectedItem?.id}})" theme="light" elevation="0" min-height="140" height="100%" rounded="lg" color="primary"
                class="d-flex flex-column align-center justify-center">
                <v-icon size="55" color="white"> mdi-truck-outline</v-icon>
                <p class="text-white">{{ $t('add_truck') }}</p>
            </v-card>
        </v-col>
        <v-col cols="12" md="3" sm="6" v-for="(item,index) in trucks" :key="index">
            <v-card @click="goTo(ProviderRoutes.truckDetails.replace('__id__',item.service.id.toString()))" rounded="lg" elevation="0" class="py-3 px-1">

                <div class="font-weight-medium text-brand-color-text-default text-start pa-2 ">
                    <!-- <div class=" d-flex align-center justify-space-between ">
                        <p class=""></p>
                        <BaseConfirmActionDialog @confirm="">
                            <template v-slot="activatorProps">
                                <v-icon v-bind="activatorProps" class="cursor-pointer" color="primary" size="25">
                                    mdi-trash-can-outline</v-icon>
                            </template>
                        </BaseConfirmActionDialog>
                    </div> -->


                    <div class="d-flex flex-column align-center justify-center ga-2 ">
                        <v-img width="100%" height="75" src="~/assets/img/cardimg.png">
                        </v-img>
                        <p class="font-weight-bold">{{item.options[0].native_value}}</p>
                        <!-- {{ item }} -->
                    </div>
                </div>
                
            </v-card>
            


        </v-col>

    </v-row>
</template>

<script setup lang="ts">
import { ProviderRoutes } from '~/core/manager/RoutesManager';
import type { childServiceListResponse, ProviderChildService } from '~/interfaces/provider/services-list/servicesList.interface';
import type { TruckDetails } from '~/interfaces/provider/Trucks/details.interface';
import type { TruckOption } from '~/interfaces/provider/Trucks/truck.interface';
import type { ResponseData } from '~/interfaces/response/response.interface';
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)
const subService = ref<ProviderChildService[]>([])
const selectedItem = ref<ProviderChildService | null>(null)
const trucks=ref<TruckDetails[]>([])
const handleChangeSubService = (subService: ProviderChildService) => {

    selectedItem.value = subService
    useAppFetch<ResponseData<TruckDetails>>().provider.eventGetTruckOfSubService(selectedItem.value.id.toString()).then((response) => {
       trucks.value=response.data
       
    })
}
const fetchSubServices = () => {
    useAppFetch<childServiceListResponse>().provider.eventGetChildServices().then((response) => {
        subService.value = response.data
        if (subService.value.length) {
            selectedItem.value = subService.value[0]
        }

    })
}
onMounted(() => {
    fetchSubServices()
})
</script>

<style scoped>
.serviceDropDown {
    height: 45px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    font-weight: bold;
    margin-bottom: 30px;
    /* border: 1px solid rgb(var(--v-theme-primary)); */
    box-shadow: 0 0 0 0.5px rgb(var(--v-theme-primary)) !important;
    border-radius: 0.5em;
    cursor: pointer;
}

.service-arrow {
    color: rgb(var(--v-theme-primary));

}
</style>