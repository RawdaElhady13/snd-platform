<template>
    <client-only>
        <v-card color="surface" class="pa-7 mt-5" rounded="xl" elevation="0">
            <!-- <h4 class="text-primary text-h5 font-weight-bold mb-8 ">About</h4> -->
    
    
            <div class="d-flex flex-column ga-7">
                <!-- COMPANY_NAME -->
                <div class="d-flex align-start ga-2" v-if="user.sndProvider?.company_name">
                    <div class="title-wrap d-flex ga-2 align-center">
                        <v-icon color="primary" icon="mdi-email"></v-icon>
                        <span class="font-weight-bold text-body-2">{{ $t("company_name") }}:</span>
                    </div>
                    <span class="value-wrap text-dark-grey">{{ user.sndProvider?.company_name }}</span>
                </div>
                <!-- EMAIL -->
                <div class="d-flex align-start ga-2">
                    <div class="title-wrap d-flex ga-2 align-center">
                        <v-icon color="primary" icon="mdi-email"></v-icon>
                        <span class="font-weight-bold text-body-2">{{ $t("email") }}:</span>
                    </div>
                    <span class="value-wrap text-dark-grey">{{ user.sndProvider?.email }}</span>
                </div>
                <!-- PHONE -->
                <div class="d-flex align-start ga-3">
                    <div class="title-wrap d-flex ga-2 align-center">
                        <v-icon color="primary" icon="mdi-phone"></v-icon>
                        <span class="font-weight-bold text-body-2">{{ $t("phone_number") }}:</span>
                    </div>
                    <span class="value-wrap text-dark-grey">{{ user.sndProvider?.phone_number }}</span>
                </div>
                <!-- COUNTRY -->
                <div class="d-flex align-start ga-3">
                    <div class="title-wrap d-flex ga-2 align-center">
                        <v-icon color="primary" icon="mdi-web"></v-icon>
                        <span class="font-weight-bold text-body-2">{{ $t("country") }}:</span>
                    </div>
                    <span class="value-wrap text-dark-grey">{{ user.sndProvider?.country_code }}</span>
                </div>
                <!-- CITY -->
                <div class="d-flex align-start ga-3">
                    <div class="title-wrap d-flex ga-2 align-center">
                        <v-icon color="primary"  icon="mdi-city-variant-outline"></v-icon>
                        <span class="font-weight-bold text-body-2">{{ $t("city") }}:</span>
                    </div>
                    <span class="value-wrap text-dark-grey">{{ city }}</span>
                </div>
    
            </div>
            
        </v-card>
    </client-only>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);


definePageMeta({middleware:['auth','snd-provider']});
const city = computed(() => {

    if (!user.value.sndProvider) return '';
    if (!user.value.sndProvider.cities) return '' 
    if (!user.value.sndProvider.cities.length) return ''
    
    
    return user.value.sndProvider.cities[0].name;
})

</script>

<style scoped>
.title-wrap {
  width: 150px;
  flex-grow: 0;
  flex-shrink: 0;
}
.value-wrap {
  word-break: break-all;
}
</style>
