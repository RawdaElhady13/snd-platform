<script setup lang="ts">
import { icons } from '~/core/manager/AssetsManager';
import RoutesManager from '~/core/manager/RoutesManager';

// const formData = ref('');

// const fd = new FormData();

// fd.append('name', formData.value)


</script>

<template>
    <v-form>
        <label for="phone-textfield" class="text-h6">Phone number</label>
        <BaseFormsPhoneTextField id="phone-textfield" placeholder="Your phone number" />
        <label for="password-textfield" class="text-h6">Password</label>
        <BaseFormsPasswordTextField />
        <NuxtLink class="text-primary">
            Forgot password ?
        </NuxtLink>
        <v-btn color="primary" class="text-surface mb-5  font-weight-bold" width="100%" height="50"
            rounded="lg">Login</v-btn>
        <p class="text-center text-primary mb-5">OR login with</p>
        <div class="d-flex align-center justify-center ga-5 mb-8">
            <NuxtLink to="https://www.google.com">
                <v-avatar size="30" :image="icons.icon_8"></v-avatar>
            </NuxtLink>
            <NuxtLink to="https://www.apple.com">
                <v-avatar size="25" :image="icons.icon_9"></v-avatar>
            </NuxtLink>
        </div>

        <NuxtLink class=" d-flex justify-center text-decoration-underline">Create your account?</NuxtLink>
    </v-form>
</template>



<style lang="scss" scoped></style>