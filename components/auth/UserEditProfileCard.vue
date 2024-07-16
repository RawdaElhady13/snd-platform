<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Country } from '~/interfaces/shared/shared.interface';

const countries = ref<Country[]>([])
const selectedCountry = ref<Country | null>(null)
const formData = ref({
    email: null,
    name: null,
    phoneNumber: null,
    country_code: null,
    city: null

})
const fetchCountries = (() => {
    useAppFetch<ResponseData<Country>>().eventGetCountries().then((response) => {
        countries.value = response.data

    })
})
onMounted(() => {
    fetchCountries()
})
const countryChanged = (value: string | null) => {
    console.log('test')
    const ar = countries.value.filter((country) => country.country_code == formData.value.country_code);
    console.log(ar)
    if (!!ar.length) {
        selectedCountry.value = ar[0]
    }
}

</script>


<template>
    <v-form>
        <label for="email" class="font-weight-medium ">Email</label>
        <v-text-field v-model="formData.email" :disabled="true" class="mt-1" type="email" width="100%"
            placeholder="triosnd@gmail.com" variant="solo-filled" id="email"></v-text-field>

        <v-row>
            <v-col cols="12" md="6">
                <label for="name" class="font-weight-medium ">Name</label>
                <v-text-field v-model="formData.name" type="text" id="name" variant="solo-filled"
                    class="mt-1"></v-text-field>
            </v-col>

            <v-col cols="12" md="6">
                <label for="phone_number" class="font-weight-medium ">Country Of residence*</label>
                <v-select @update:model-value="countryChanged" v-model="formData.country_code" :items="countries"
                    item-value="country_code" class="mt-1" variant="solo-filled" item-title="name"
                    placeholder="type your country of residence">
                </v-select>
                <!-- <BaseFormsPhoneField :country-no-change="true" :country="selectedCountry"
                    v-model="formData.phone_number" id="phone_number" variant="solo-filled"
                    :rules="[validationRules.required]" placeholder="Type your phone number" class="mt-1">
                </BaseFormsPhoneField> -->

            </v-col>

            <v-col cols="12" md="6">
                <label for="city"> City</label>
                <v-select v-model="formData.city" :items="selectedCountry ? selectedCountry.cities : []"
                    placeholder="city" class="mt-1" variant="solo-filled" item-title="name" item-value="id"></v-select>
            </v-col>
        </v-row>

    </v-form>
</template>



<style scoped></style>