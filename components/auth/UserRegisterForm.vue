<script setup lang="ts">
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Country } from '~/interfaces/shared/shared.interface';


const showPassword = ref(false);
const showConfirmPassword = ref(false);
const termsCheck = ref(false);
const tipsCheck = ref(false);


const countries = ref<Country[]>([]);

const formData = ref({
    name: null,
    phone_number: null,
    email: null,
    password: null,
    country_code: null,
    city_id: null,
})
const confirmPassword = ref(null);
const selectedCountry = ref<Country | null>(null);

const fetchContries = () => {

    useAppFetch<ResponseData<Country>>().eventGetCountries()
        .then(response => {
            countries.value = response.data;
        })
}
const validationReq = (v: any) => {

    return !!v || "Required!"
}
const countryChanged = (value: string | null) => {

    const ar = countries.value.filter(item => item.country_code == formData.value.country_code);

    if (!!ar.length) {

        selectedCountry.value = ar[0];
    }
}

onMounted(() => {
    fetchContries();
})

</script>

<template>
    <v-form>
        <h6 class="text-h6 font-weight-bold mt-2 mb-3">Finish signing up</h6>

        <v-row>

            <!-- NAME -->
            <v-col cols="12" md="6">
                <label for="first-name" class="font-weight-medium">First name*</label>
                <v-text-field id="first-name" v-model="formData.name" variant="solo-filled" type="text"
                    :rules="[validationReq]" placeholder="First name" class="mt-1"></v-text-field>
            </v-col>

            <!-- EMAIL -->
            <v-col cols="12" md="6">
                <label for="email" class="font-weight-medium">Email*</label>
                <v-text-field id="email" v-model="formData.email" variant="solo-filled" type="email"
                    :rules="[validationReq]" placeholder="Your email" class="mt-1"></v-text-field>
            </v-col>

            <!-- COUNTRY -->
            <v-col cols="12" md="6">
                <label for="country" class="font-weight-medium">Country of residence*</label>
                <v-select v-model="formData.country_code" @update:model-value="countryChanged"
                    :items="countries" item-value="country_code" item-title="slug" id="country"
                    variant="solo-filled" :rules="[validationReq]" placeholder="Select your country of residence"
                    class="mt-1"></v-select>
            </v-col>

            <!-- PHONE NUMBER -->
            <v-col cols="12" md="6">
                <label for="city" class="font-weight-medium">Phone number*</label>
                <BaseFormsPhoneTextField id="city" variant="solo-filled" :rules="[validationReq]"
                    placeholder="Type your phone number" class="mt-1"></BaseFormsPhoneTextField>
            </v-col>
            <!-- CITY -->
            <v-col cols="12" md="6">
                <label for="city" class="font-weight-medium">City*</label>
                <v-select v-model="formData.city_id"
                    :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']" id="city"
                    variant="solo-filled" :rules="[validationReq]" placeholder="Select your City"
                    class="mt-1"></v-select>
            </v-col>
            <!-- PASSWORD -->
            <v-col cols="12" md="6">
                <label for="password" class="font-weight-medium">Password*</label>
                <v-text-field v-model="formData.password" :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showPassword = !showPassword" id="password" variant="solo-filled"
                    :type="showPassword ? 'text' : 'password'" :rules="[validationReq]" placeholder="Your password"
                    class="mt-1"></v-text-field>
            </v-col>
            <!-- CONFIRM PASSWORD -->
            <v-col cols="12" md="6">
                <label for="confirm-password" class="font-weight-medium">Confirm Password*</label>
                <v-text-field v-model="confirmPassword"
                    :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showConfirmPassword = !showConfirmPassword" id="confirm-password"
                    variant="solo-filled" :type="showConfirmPassword ? 'text' : 'password'" :rules="[validationReq]"
                    placeholder="Confirm your password" class="mt-1"></v-text-field>
            </v-col>
            <div class="d-flex flex-column no-details text-primary">
                <!-- CHECK TERMS -->
                <v-checkbox density="compact" :hide-details="true" v-model="termsCheck" color="primary"
                    :rules="[v => !!v || '']" label="I agree to terms & conditions" required></v-checkbox>
                <!-- CHECK TIPS -->
                <v-checkbox density="compact" :hide-details="true" v-model="tipsCheck" color="primary"
                    :rules="[v => !!v || '']" label="I'd like to stay informed about the latest news and tips"
                    required></v-checkbox>
            </div>
            <!-- SUBMIT BTN -->
            <v-col cols="12" md="7" class="mx-auto mt-5">
                <v-btn color="primary" type="submit" height="50" rounded="lg" class="text-white" block>
                    Agree and continue
                </v-btn>
            </v-col>
        </v-row>
    </v-form>
</template>



<style scoped></style>