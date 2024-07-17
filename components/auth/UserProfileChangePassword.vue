<template>
    <v-form ref="changePasswordFormRef" @submit.prevent="changePasswordSubmit()">
        <!-- <label for="password"  class=" font-weight-medium">Old Password*</label>
        <v-text-field v-model="formData.password" class="mt-1" type="password" id="password" variant="solo-filled"
            placeholder="type your old password" :rules="[validationRules.required,validationRules.min]"></v-text-field> -->


        <label for="password" class="font-weight-medium">New Password*</label>
        <v-text-field v-model="formData.newPassword" class="mt-1" type="password" id="password" variant="solo-filled"
            placeholder="type your new password" :rules="[validationRules.required,validationRules.min]"></v-text-field>


        <label for="password" class="font-weight-medium">Confirm New Password*</label>
        <v-text-field  v-model="formData.confirmedPassword" class="mt-1" type="password" id="password"
            variant="solo-filled" placeholder="confirm the new password" :rules="[validationRules.required,validationRules.match]"></v-text-field>


        <div class="d-flex justify-center ">
            <v-btn rounded="lg" color="primary" width="40%" type="submit" class="text-surface mt-5"
                height="55">save</v-btn>
        </div>
    </v-form>

</template>

<script setup lang="ts">
const formData = ref({
    password: null,
    newPassword: null,
    confirmedPassword: null

})


const validationRules={
    required:(v:any)=>!!v || 'required',
    min:(v:any)=>v.length>=8 || 'at least 8 character',
    match:(v:any)=>v==formData.value.newPassword ||'password not match'
}
const changePasswordFormRef = ref(null);

const changePasswordSubmit = () => {
    if (!changePasswordFormRef.value) return
    //@ts-ignore
    if (!changePasswordFormRef.value.validate()) return
}
</script>

<style scoped></style>