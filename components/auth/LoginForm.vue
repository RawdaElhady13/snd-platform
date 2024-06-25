<script setup lang="ts">
import { icons } from '~/core/manager/AssetsManager';
import RoutesManager from '~/core/manager/RoutesManager';
import type { Country } from '~/interfaces/shared/shared.interface';
import type { AuthLoginResponse } from '~/interfaces/user/auth/auth.interface';

//  const formData = ref('');
const showPassword = ref(false);
const formRef = ref(null);
const formData = ref({
    phone_number: '',
    password: '',
    country_code: '',
    device_token: Math.random() * 10000 + 1,
    device_version: 12,
});
const validationReq = {
    required: (v: any) => !!v || 'phone number is required',
}
const handleCountry = (country: Country) => {
    formData.value.country_code = country.country_code;
}

const onSubmit = async () => {

    if (!formRef.value) return;
    //@ts-ignore
    const { valid } = await formRef.value.validate();

    if (!valid) return;
    

    const fd = new FormData();

    for (const name in formData.value) {

        //@ts-ignore
        fd.append(name, formData.value[name].toString())

    }


    useAppFetch<AuthLoginResponse>()
    .loginEvent(fd)
    .then(resposne => {
        console.log(resposne);
    })

}

</script>

<template>
    <v-form ref="formRef" @submit.prevent="onSubmit">

        <label for="phone-number" class="font-weight-medium">Phone number</label>
        <BaseFormsPhoneTextField @country-changed="handleCountry" id="phone-number" placeholder="Your phone number"
            v-model="formData.phone_number" :rules="[validationReq.required]" />


        <label for="password" class="font-weight-medium">Password*</label>
        <v-text-field :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'" v-model="formData.password"
            @click:append-inner="showPassword = !showPassword" id="password" variant="solo-filled"
            :type="showPassword ? 'text' : 'password'" :rules="[validationReq.required]" placeholder="Your password"
            class="mt-1"></v-text-field>


        <NuxtLink class="text-primary">
            Forgot password ?
        </NuxtLink>

        <v-btn color="primary" type="submit" class="text-surface mb-5  font-weight-bold" width="100%" height="50"
            rounded="lg">Login</v-btn>


        <p class="text-center text-primary mb-5">OR login with</p>

        <div class="d-flex align-start justify-center ga-5 mb-8">
            <v-avatar size="30" :image="icons.icon_8"></v-avatar>
            <v-avatar size="25" :image="icons.icon_9"></v-avatar>
        </div>
        <NuxtLink class=" d-flex justify-center text-decoration-underline">Create your account?</NuxtLink>
    </v-form>
</template>



<style lang="scss" scoped></style>