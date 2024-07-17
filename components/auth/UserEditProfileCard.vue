<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Country } from '~/interfaces/shared/shared.interface';

const countries = ref<Country[]>([])
const selectedCountry = ref<Country | null>(null)
const authStore = useAuthStore();
const { user } = storeToRefs(authStore)
const formData = ref({
    email: null || '',
    name: null || '',
    phone_number: null || '',
    country_code: null || '',
    city_id: null || ''
})
const fetchCountries = async () => {
    await useAppFetch<ResponseData<Country>>().eventGetCountries()
        .then((response) => {
        countries.value = response.data

    })
}
const setData = () => {
    if (user.value) {
        formData.value.email = user.value.email
        formData.value.name = user.value.name
        formData.value.phone_number = user.value.phone_number
        formData.value.country_code = user.value.country_code
        formData.value.city_id = user.value.city.name

    }
}
onMounted(() => {
    fetchCountries()
    .then(() => {
        setData()
    })

})



const countryChanged = (value: string | null) => {
    const country = countries.value.find(country => country.country_code == value);
    if (country) {
        selectedCountry.value = country
    }
}

</script>


<template>
    <v-form>
        <label for="email" class="font-weight-medium ">Email</label>
        <v-text-field v-model="formData.email" :disabled="true" class="mt-1" type="email" width="100%"
            placeholder="triosnd@gmail.com" variant="solo-filled" id="email"></v-text-field>

        <v-row>

            <!-- Name -->
            <v-col cols="12" md="6">
                <label for="name" class="font-weight-medium ">Name</label>
                <v-text-field v-model="formData.name" type="text" id="name" variant="solo-filled"
                    class="mt-1"></v-text-field>
            </v-col>
            <!-- Phone Number -->
            <v-col cols="12" md="6">
                <label for="phone_number" class="font-weight-medium ">Phone Number</label>
                <BaseFormsPhoneField :country-no-change="true" :country="selectedCountry"
                    v-model="formData.phone_number" id="phone_number" variant="solo-filled"
                    placeholder="Type your phone number" class="mt-1">
                </BaseFormsPhoneField>
            </v-col>
            <!-- COUNTRY -->

            <v-col cols="12" md="6">

                <label for="country" class="font-weight-medium ">Country Of residence*</label>
                <v-select @update:model-value="countryChanged" :items="countries" item-value="country_code" class="mt-1"
                    variant="solo-filled" item-title="name" placeholder="type your country of residence"
                    menu-icon="mdi-chevron-down" id="country">
                </v-select>

            </v-col>


            <!-- CITIES -->

            <v-col cols="12" md="6">
                <label for="city"> City</label>
                <v-select v-model="formData.city_id" :items="selectedCountry?.cities" placeholder="city" class="mt-1"
                    variant="solo-filled" item-title="name" item-value="id"></v-select>

            </v-col>


            <!-- BUTTON -->
            <v-col cols="12" md="6" class="mx-auto">
                <v-btn rounded="lg" color="primary" type="submit" block class="text-surface mt-5"
                    height="55">save</v-btn>
            </v-col>
        </v-row>

    </v-form>
</template>



<style scoped></style>