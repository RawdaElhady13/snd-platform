<script setup lang="ts">
import { icons } from '~/core/manager/AssetsManager';
import RoutesManager from '~/core/manager/RoutesManager';
import type { Country } from '~/interfaces/shared/shared.interface';
import type { AuthResponse } from '~/interfaces/auth/auth.interface';
import * as jose from 'jose'


const router = useRouter();
const localePath = useLocalePath();
const { login, loginWithSocial } = useAuthStore();
const authStore = useAuthStore();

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
const loading = ref(false);
const validationRules = {
    required: (v: any) => !!v || 'phone number is required',
    min: (v: any) => v.length >= 8 || 'At leaset 8 character',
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



    loading.value = true;
    login(fd)
        .then(() => {

            if (authStore.isLoggedIn) {
                router.push(localePath(RoutesManager.home))
            }
        })
        .finally(() => {

            loading.value = false;
        })

}



//@ts-ignore
const onGoogleLoginSuccess = async (response) => {


    interface GoogleResponse {
        iss: string
        azp: string
        aud: string
        sub: string
        email: string
        email_verified: boolean
        nbf: number
        name: string
        picture: string
        given_name: string
        family_name: string
        iat: number
        exp: number
        jti: string
    }



    const payload: GoogleResponse = jose.decodeJwt(response.credential)


    const fd = new FormData();

    fd.append('name', payload.name.toString())
    fd.append('email', payload.email.toString())
    fd.append('avatar_path', payload.picture.toString())
    fd.append('social_id', payload.nbf.toString())
    fd.append('device_token', formData.value.device_token.toString())
    fd.append('social_type', 'google')


    loading.value = true;
    loginWithSocial(fd)
        .then(() => {

            if (authStore.isLoggedIn) {
                router.push(localePath(RoutesManager.home))
            }
        })
        .finally(() => {

            loading.value = false;
        })

}
// const onSignIn = (googleUser) => {

//     const profile = googleUser.getBasicProfile();
//     console.log('ID: ' + profile.getId()); // Do not send to your backend! Use an ID token instead.
//     console.log('Name: ' + profile.getName());
//     console.log('Image URL: ' + profile.getImageUrl());
//     console.log('Email: ' + profile.getEmail()); // This is null if the 'email' scope is not present.
// }

const go = () => {

    // gapi.load('auth2', function () {
    //     const auth2 = gapi.auth2.init({
    //         client_id: '74305358570-oan55m9h9mkuune0f72ogm7hcdr9eg5u.apps.googleusercontent.com',
    //     });

    //     auth2.signIn()
    //     .then( googleUser => {
    //         onSignIn(googleUser);
    //     });
    // });

    //@ts-ignore
    google.accounts.id.prompt(); // also display the One Tap dialog
}


onMounted(() => {


    //@ts-ignore
    google.accounts.id.initialize({
        client_id: "74305358570-oan55m9h9mkuune0f72ogm7hcdr9eg5u.apps.googleusercontent.com",
        callback: onGoogleLoginSuccess
    });
    
    //@ts-ignore
    AppleID.auth.init({
        clientId: '[CLIENT_ID]',
        scope: '[SCOPES]',
        redirectURI: '[REDIRECT_URI]',
        state: '[STATE]',
        nonce: '[NONCE]',
        usePopup: true
    });
    // google.accounts.id.renderButton(
    //   document.getElementById("google-login-btn"),
    //   { theme: "outline", shape: 'circle', size: "large", type: 'icon' }  // customization attributes
    // );
    // google.accounts.id.prompt(); // also display the One Tap dialog
})

</script>

<template>
    <v-form ref="formRef" @submit.prevent="onSubmit">

        <p v-if="authStore.authError && !authStore.authError.success"
            class="text-body-2 font-weight-bold text-error mb-2"> {{ authStore.authError.error.message }} </p>

        <label for="phone-number" class="font-weight-medium">Phone number</label>
        <BaseFormsPhoneTextField @country-changed="handleCountry" id="phone-number" placeholder="Your phone number"
            v-model="formData.phone_number" :rules="[validationRules.required]" />


        <label for="password" class="font-weight-medium">Password*</label>
        <v-text-field :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'" v-model="formData.password"
            @click:append-inner="showPassword = !showPassword" id="password" variant="solo-filled"
            :type="showPassword ? 'text' : 'password'" :rules="[validationRules.required, validationRules.min]"
            placeholder="Your password" class="mt-1"></v-text-field>


        <NuxtLink :to="localePath(RoutesManager.resetPassword)" class="text-primary">
            Forgot password ?
        </NuxtLink>

        <v-btn :disabled="loading" :loading="loading" color="primary" type="submit"
            class="text-surface mb-5 mt-5  font-weight-bold" width="100%" height="50" rounded="lg">Login</v-btn>


        <p class="text-center text-primary mb-5">OR login with</p>

        <div class="d-flex align-start justify-center ga-5 mb-8">
            <v-avatar class="pointer" @click="go" id="google-login-btn" size="30" :image="icons.icon_8"></v-avatar>
            <v-avatar id="appleid-signin" size="25" :image="icons.icon_9"></v-avatar>

        </div>
        <NuxtLink :to="localePath(RoutesManager.register)"
            class="text-brand-color-text-default font-weight-medium d-flex justify-center text-decoration-underline">
            Create your account?</NuxtLink>
    </v-form>
</template>



<style lang="scss" scoped></style>