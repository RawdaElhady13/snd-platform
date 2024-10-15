<template>
    <v-sheet class="pt-5 pb-16" >
        <v-container>
            <v-row>
                <v-col cols="12" md="4" sm="6">
                    <v-dialog max-width="700" v-model="dialog">
                        <template v-slot:activator="{ props: activatorProps }">
                            <v-card v-bind="activatorProps" theme="light" elevation="0" min-height="140" height="100%"
                                rounded="lg" color="primary" class="d-flex flex-column align-center justify-center">
                                <v-icon size="35" color="white">mdi mdi-plus-box</v-icon>
                                <p class="text-white">{{ $t("add_service") }}</p>
                            </v-card>
                        </template>

                        <template v-slot:default="{ isActive }">
                            <v-card class="py-16 px-13" rounded="lg" >
                                <v-row>
                                    <v-col cols="12" md="6">
                                        <label for="name" class="font-weight-medium">{{ $t('main_service') }}</label>
                                        <v-select v-model="selectedParentService"
                                            @update:model-value="changeSelectedParentService" :items="parentServices"
                                            item-title="name" item-value="id" variant="solo-filled" class="mt-3"> </v-select>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <label for="name" class="font-weight-medium">{{ $t('sub_services') }}</label>
                                        <v-select :placeholder="$t('select_service')" v-model="selectedChildServices" :items="childOfParent"
                                            item-title="name" item-value="id" variant="solo-filled" class="mt-3">
                                        </v-select>
                                    </v-col>
                                    <v-col cols="12" md="6" class="mx-auto">
                                        <v-btn @click="addService" height="45" block color="primary"
                                            class="text-surface" rounded="lg">{{$t('add')}}</v-btn>
                                    </v-col>
                                </v-row>
                            </v-card>
                        </template>
                    </v-dialog>
                </v-col>
                <v-col cols="12" md="4" sm="6" v-for="(item, index) in childServices" :key="index">
                    <v-card rounded="lg" variant="outlined" color="primary" class="pa-1">
                        <div class="font-weight-medium text-brand-color-text-default text-start pa-2">
                            <div class="d-flex justify-end">
                                <BaseConfirmActionDialog @confirm="deleteService(item.id.toString(), index)"
                                    v-model="confirmDialog[index]" :dialog="confirmDialog[index]" :loading="loading">
                                    <template v-slot="activatorProps">
                                        <v-icon v-bind="activatorProps" class="cursor-pointer" color="red" size="25">
                                            mdi-trash-can-outline</v-icon>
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
                            <div  class="d-flex ga-6 align-center">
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
                        <v-skeleton-loader class="mx-auto border" type="image"></v-skeleton-loader>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import type { Parent } from "~/interfaces/provider/services-list/parentList.interface";
import type {
    ProviderChildService,
    childServiceListResponse,
} from "~/interfaces/provider/services-list/servicesList.interface";
import type { ResponseData, ResponseWithValue } from "~/interfaces/response/response.interface";

const loading = ref(true);
const dialog = ref(false);
const confirmDialog = ref<boolean[]>([]);
const childServices = ref<ProviderChildService[]>([]);
const parentServices = ref<Parent[]>([]);
const childOfParent = ref<ProviderChildService[]>([])
const selectedParentService = ref<null | number>(null)
const selectedChildServices = ref<null | number>(null)

definePageMeta({middleware:['auth','snd-provider']});

const fetchChildServices = () => {
    loading.value = true;
    useAppFetch<childServiceListResponse>()
        .provider.eventGetChildServices()
        .then((response) => {
            childServices.value = response.data;
        })
        .finally(() => {
            loading.value = false;
        });
};

const fetchServicesParent = () => {
    useAppFetch<ResponseData<Parent>>().provider.eventGetServicesParent().then((response) => {

        parentServices.value = response.data
        selectedParentService.value = parentServices.value[0].id
        changeSelectedParentService(selectedParentService.value)
    })
}
const changeSelectedParentService = (id: number) => {

    useAppFetch<childServiceListResponse>().provider.eventGetChildOfParent(id.toString()).then((response) => {
        childOfParent.value = response.data.children
        selectedChildServices.value=null
    })

}

const addService = () => {
    if (!selectedChildServices.value) return;
    const fd = new FormData()
    fd.append('service_id[]', selectedChildServices.value.toString())
    useAppFetch<ResponseData<Parent>>().provider.eventAddService(fd).then((response) => {
        dialog.value = false
        fetchChildServices()
        notifyAlert('success', response.meta.message)
    })
        .catch((error) => {
            SET_ERROR(error)
        })
}


const deleteService = (id: string, index: number) => {
    const fd = new FormData();
    fd.append('service_id[]', id)
    useAppFetch<ResponseWithValue<ProviderChildService>>()
        .provider.eventDeleteService(fd)
        .then((response) => {
            confirmDialog.value[index] = false;
            notifyAlert("success", response.meta.message);
            childServices.value.splice(index, 1);
        })
        .catch((error) => {
            SET_ERROR(error)
        })
};

onMounted(() => {
    fetchServicesParent()
    fetchChildServices();
});


</script>

<style scoped></style>