<script setup lang="ts">


const showPassword = ref(false);
const showConfirmPassword = ref(false);
const termsCheck = ref(false);


const validationReq = (v: any) => {

    return !!v || "Required!"
}

</script>

<template>
    <v-form>
        <h6 class="text-h6 font-weight-bold mt-2 mb-3">Finish signing up</h6>

        <v-row>
            <v-col cols="12" md="6">
                <label for="first-name" class="font-weight-medium">First name*</label>
                <v-text-field id="first-name" variant="solo-filled" type="text" :rules="[validationReq]"
                    placeholder="First name" class="mt-1"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
                <label for="last-name" class="font-weight-medium">Last name*</label>
                <v-text-field id="last-name" variant="solo-filled" type="text" :rules="[validationReq]"
                    placeholder="Last name" class="mt-1"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
                <label for="country" class="font-weight-medium">Country of residence*</label>
                <v-select :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']" id="country"
                    variant="solo-filled" :rules="[validationReq]" placeholder="Select your country of residence"
                    class="mt-1"></v-select>
            </v-col>
            <v-col cols="12" md="6">
                <label for="email" class="font-weight-medium">Email*</label>
                <v-text-field id="email" variant="solo-filled" type="email" :rules="[validationReq]"
                    placeholder="Your email" class="mt-1"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
                <label for="city" class="font-weight-medium">Phone number*</label>
                <BaseFormsPhoneTextField id="city" variant="solo-filled" :rules="[validationReq]"
                    placeholder="Type your phone number" class="mt-1"></BaseFormsPhoneTextField>
            </v-col>
            <v-col cols="12" md="6">
                <label for="city" class="font-weight-medium">Country of residence*</label>
                <v-select :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']" id="city"
                    variant="solo-filled" :rules="[validationReq]" placeholder="Select your City"
                    class="mt-1"></v-select>
            </v-col>
            <v-col cols="12" md="6">
                <label for="password" class="font-weight-medium">Password*</label>
                <v-text-field :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showPassword = !showPassword" id="password" variant="solo-filled"
                    :type="showPassword ? 'text' : 'password'" :rules="[validationReq]" placeholder="Your password"
                    class="mt-1"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
                <label for="confirm-password" class="font-weight-medium">Confirm Password*</label>
                <v-text-field :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showConfirmPassword = !showConfirmPassword" id="confirm-password"
                    variant="solo-filled" :type="showConfirmPassword ? 'text' : 'password'" :rules="[validationReq]"
                    placeholder="Confirm your password" class="mt-1"></v-text-field>
            </v-col>
            <div class="d-flex flex-column no-details">
                <v-checkbox v-model="termsCheck" color="primary" :rules="[v => !!v || '']" label="I agree to terms & conditions"
                    required></v-checkbox>
                <v-checkbox v-model="termsCheck" color="primary" :rules="[v => !!v || '']" label="I'd like to stay informed about the latest news and tips"
                    required></v-checkbox>
            </div>
        </v-row>
    </v-form>
</template>



<style scoped></style>