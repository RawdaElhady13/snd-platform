<script setup lang="ts">
import { useNotification } from '@kyvg/vue3-notification';
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Country } from '~/interfaces/shared/shared.interface';

const countries = ref<Country[]>([])
const selectedCountry = ref<Country | null>(null)
const authStore = useAuthStore();
const { user,authError } = storeToRefs(authStore)
const { update } = useAuthStore();
const updateBtnLoading=ref(false);
interface EditUserFormData {
    email: null | string;
    name: null | string;
    phone_number: null | string;
    country_code: null | string;
    city_id: null | number;
}

const formData = ref<EditUserFormData>({
    email: null,
    name: null,
    phone_number: null,
    country_code: null,
    city_id: null
})
const {notify}=useNotification()




const userEditFormRef = ref(null);

const userEditFormValidation = ({
    required: (v: any) => !!v || 'required',
    min: (v: any) => v.length < 12 || 'at least 12 number'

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
        formData.value.city_id = user.value.city.id

    }
    countryChanged(formData.value.country_code)

}

const countryChanged = (value: string | null) => {
    const country = countries.value.find(country => country.country_code == value);
    if (country) {
        selectedCountry.value = country
    }
}


const editFormSubmit =async () => {
    updateBtnLoading.value=true
    if (!userEditFormRef.value) return
    // @ts-ignore
    const { valid } =await userEditFormRef.value?.validate()
    if (!valid) return
    
    console.log('ee')
    const fd = new FormData()
    for (const name in formData.value) {
        // @ts-ignore
        fd.append(name, formData.value[name].toString())
    }
    update(fd).then(()=>{
        updateBtnLoading.value=false
        if(authError.value && !authError.value.success) return
        notify({
            type:'success',
            title:'Your Profile has been updated'
        })    
    
    })
}
onMounted(() => {
    fetchCountries()
        .then(() => {
            setData()
        })

})





</script>


<template>
    <v-form ref="userEditFormRef" @submit.prevent="editFormSubmit">
        <label for="email" class="font-weight-medium ">Email</label>
        <v-text-field v-model="formData.email" :disabled="true" class="mt-1" type="email" width="100%"
            placeholder="triosnd@gmail.com" variant="solo-filled" id="email"></v-text-field>

        <v-row>

            <!-- Name -->
            <v-col cols="12" md="6">
                <label for="name" class="font-weight-medium ">Name</label>
                <v-text-field :rules="[userEditFormValidation.required]" v-model="formData.name" type="text" id="name"
                    variant="solo-filled" class="mt-1"></v-text-field>
            </v-col>
            <!-- Phone Number -->
            <v-col cols="12" md="6">
                <label for="phone_number" class="font-weight-medium ">Phone Number</label>
                <BaseFormsPhoneField :rules="[userEditFormValidation.required, userEditFormValidation.min]"
                    :country-no-change="true" :country="selectedCountry" v-model="formData.phone_number"
                    id="phone_number" variant="solo-filled" placeholder="Type your phone number" class="mt-1">
                </BaseFormsPhoneField>
            </v-col>
            <!-- COUNTRY -->

            <v-col cols="12" md="6">

                <label for="country" class="font-weight-medium ">Country Of residence*</label>
                <v-select @update:model-value="countryChanged" v-model="formData.country_code" :items="countries"
                    item-value="country_code" class="mt-1" variant="solo-filled" item-title="name"
                    placeholder="type your country of residence" menu-icon="mdi-chevron-down" id="country">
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
                <v-btn rounded="lg" :disabled="updateBtnLoading"  color="primary" type="submit" block class="text-surface mt-5"
                    height="55" :loading="updateBtnLoading">save
                </v-btn>
            </v-col>
        </v-row>

    </v-form>
</template>



<style scoped></style>