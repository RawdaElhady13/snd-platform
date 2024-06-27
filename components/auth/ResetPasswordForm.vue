<script setup lang="ts">
const email = ref("");
const authStore = useAuthStore();
const { resetPassword } = useAuthStore();
const { resetPasswordSuccessMessage } = storeToRefs(authStore);
const showMessage = ref(false);
const resetForm = ref(null);
const loading=ref(false);

const emailRules = ref([
  (value) => {
    if (value) return true;

    return "E-mail is requred.";
  },
  (value) => {
    if (/.+@.+\..+/.test(value)) return true;

    return "E-mail must be valid.";
  },
]);
const handleReset = async () => {
 
  if (!resetForm.value) return;
  //@ts-ignore
  const { valid } = await resetForm.value.validate();
  console.log(resetForm.value)
  console.log(valid)
  if (!valid) return;
  loading.value=true

  const fd = new FormData();
  fd.append('email', email.value)
  console.log(fd)

  resetPassword(fd)
  .then(()=>{
    loading.value=false
  })
}

onBeforeUnmount(() => {
  resetPasswordSuccessMessage.value = '';
})


</script>

<template>
  <v-form ref="resetForm" @submit.prevent="handleReset">
    
    <p v-if="authStore.authError && !authStore.authError.success" class="text-body-2 font-weight-bold text-error mb-2"> {{ authStore.authError.error.message }} </p>

    
    <p v-if="resetPasswordSuccessMessage" class="text-body-2 font-weight-bold text-success mb-2"> {{ resetPasswordSuccessMessage }} </p>


    <p class="text-body font-weight-bold mb-3">
      Add your registered email address and we will send an email with a link to
      reset your password
    </p>
    <label for="email" class=" font-weight-medium">Email</label>
    <v-text-field type="email" id="email" placeholder="Your Email" variant="solo-filled" v-model="email"
      :rules="emailRules">
    </v-text-field>

    <v-btn  :loading="loading" color="primary" class="text-surface text-md-h5 mt-1" rounded="lg" width="100%" size="x-large" type="submit">
      Reset
    </v-btn>
  </v-form>
</template>

<style lang="scss" scoped></style>
