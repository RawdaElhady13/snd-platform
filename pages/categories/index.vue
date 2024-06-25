<script setup lang="ts">
import { bg, heros } from "~/core/manager/AssetsManager";
import RoutesManager from "~/core/manager/RoutesManager";
import type { Parent, UserServicesListResponse } from "~/interfaces/user/services-list/servicesList.interface.ts"

const localePath = useLocalePath();
const heroHeight = ref("450px");


const serviceList = ref<Parent[]>([]);

const isOdd = (num: number) => num % 2;

const fetchUserServices = () => {
    useAppFetch<UserServicesListResponse>()
        .eventGetUserServices()
        .then((response) => {

            response.data.forEach(item => {
                const ar = serviceList.value.filter(storedItem => storedItem.id == item.parent.id);



                if (!ar.length) {

                    serviceList.value.push(item.parent);
                }

            })
        });
};
onMounted(() => {
    fetchUserServices();
});

</script>

<template>
    <v-container>
        <v-card theme="dark" width="100%" height="50vh" :image="bg.bg_4" class="d-flex align-end justify-end pa-8 ">
            <h1 class="text-h4 text-sm-h3 text-md-h2 text-lg-h1 shadow">
                خدماتنا
            </h1>
        </v-card>
    </v-container>
    <v-sheet class="service-list" v-for="(item, index) in serviceList">

        <v-sheet v-if="isOdd(index)" color="transparent" class="py-16">
            <v-container>
                <v-row>
                    <v-col cols="12" sm="6">
                        <div class="pa-12 text-end">
                            <h1 class="text-primary mb-10">{{ item.name }}</h1>
                            <p class="mb-5">
                                {{ item.description }}
                            </p>
                            <base-gradient-btn :to="localePath(RoutesManager.category + item.id)" class="mt-7 mt-lg-12">
                                تتبع طلبك
                            </base-gradient-btn>
                        </div>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-card width="100%" :height="heroHeight" :image="item.icon_path" rounded="lg">
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
        </v-sheet>

        <v-sheet v-else color="transparent" class="py-16">
            <v-container>
                <v-row>
                    <v-col cols="12" md="6">
                        <v-card width="100%" :height="heroHeight" :image="item.icon_path" rounded="lg"></v-card>
                    </v-col>
                    <v-col cols="12" md="6">
                        <div class="text-end pa-12">
                            <h1 class="text-primary mb-10">{{ item.name }}</h1>
                            <p class="mb-5">
                               {{item.description}}
                            </p>
                            <base-gradient-btn :to="localePath(RoutesManager.category + item.id)" class="mt-7 mt-lg-12">
                                تتبع طلبك
                            </base-gradient-btn>
                        </div>
                    </v-col>
                </v-row>
            </v-container>
        </v-sheet>

    </v-sheet>
</template>

<style lang="scss" scoped>
.shadow {
    text-shadow: 5px 5px 5px rgba(var(--v-theme-primary), 0.3);
    font-weight: bold;
}
</style>
