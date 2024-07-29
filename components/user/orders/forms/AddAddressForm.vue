<template>
    <v-dialog max-width="900" v-model="dialog">


        <template v-slot:activator="{ props: activatorProps }">
            <slot v-bind="activatorProps"></slot>
        </template>
        <template v-slot:default="{ isActive }">

            <v-card class="pa-10" rounded="lg">
                <v-form ref="formRef" @submit.prevent="onsubmit()">
                    <v-row>
                        <v-col cols="12" sm="6">
                            <label for="">الدوله *</label>
                            <v-select v-model="selectedCountry" :rules="[validationRules.required]" placeholder="select country"
                                @update:model-value="handleSelectedCountry" class="mt-2" variant="solo-filled"
                                menu-icon="mdi-chevron-down" color="primary" :items="countries" item-value="id"
                                item-title="name">

                            </v-select>

                        </v-col>
                        <v-col cols="12" sm="6">
                            <label for="">المدينه *</label>
                            <v-select v-model="selectedCity" :rules="[validationRules.required]"
                                placeholder="select city" class="mt-2" variant="solo-filled"
                                menu-icon="mdi-chevron-down" :items="selectedCountry ? selectedCountry.cities : []"
                                item-title="name" item-value="id">


                            </v-select>


                        </v-col>
                        <v-col cols="12" sm="6" class="mx-auto">
                            <v-btn type="submit" height="45" rounded="lg" width="100%" color="primary"
                                class="text-surface">
                                save</v-btn>

                        </v-col>
                    </v-row>


                </v-form>
            </v-card>
        </template>
    </v-dialog>



</template>

<script setup lang="ts">
import type { ResponseData, ResponseWithValue } from '~/interfaces/response/response.interface';
import type { City, Country } from '~/interfaces/shared/shared.interface';

// ############### Define ##########
const countries = ref<Country[]>([]);
const selectedCountry = ref<Country | null>()
const formRef = ref(null)

const selectedCity = ref<City | null>(null);
const dialog = ref(false)
const props = defineProps(['city'])
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);


//#################### METHODS ############
const fetchCountries = () => {
    console.log('hi')
    useAppFetch<ResponseData<Country>>().eventGetCountries().then((response) => {
        countries.value = response.data

        selectedCountry.value = countries.value.find((item) => {

            if (!user.value) return;

            return item.country_code == user.value.country_code

        })
    })
}
const handleSelectedCountry = (countryId: any) => {
    selectedCity.value = null
    selectedCountry.value = countries.value.find((item) => {
        return item.id == countryId



    })
}
const validationRules = {
    required: (v: any) => !!v || 'required'
}

// watch(user, (newValue) => {
//     if (newValue) {

//     }
// })
const onsubmit = async () => {
    if (!formRef.value) return
    //@ts-ignore
    const { valid } = await formRef.value.validate()
    if (!valid) return
    const fd = new FormData()
    if (!selectedCity.value) return
    console.log('in')
    fd.append('city_id', selectedCity.value.toString())
    useAppFetch<ResponseWithValue<City>>().eventAddCity(fd).then((response) => {
        notifyAlert('success', response.meta.message)

        dialog.value = false
    }).catch((error) => {
        SET_ERROR(error)
    })
}

onMounted(() => {
    console.log("User", user.value)
    fetchCountries()
    if (props.city) {
        selectedCity.value = props.city
    }
})


</script>

<style scoped></style>