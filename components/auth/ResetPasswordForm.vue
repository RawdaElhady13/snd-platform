<script setup>
const email = ref("");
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
</script>

<template>
  <div class="reset-password w-75">
    <h2 class="text-subtitle-1 font-weight-black ">
      Add your registered email address and we will send an email with a link to
      reset your password
    </h2>
    <v-form class="mt-5" @submit.prevent>
      <label for="email" class="text-h6">Email</label>
      <v-text-field
        type="email"
        id="email"
        placeholder="Your Email"
        variant="solo-filled"
        v-model="email"
        :rules="emailRules"
      >
      </v-text-field>
      <v-btn
        color="primary"
        class="text-surface font-weight-bold text-md-h5 mt-2"
        rounded="lg"
        width="100%"
        size="x-large"
        type="submit"
      >
        Reset
      </v-btn>
    </v-form>
  </div>
</template>

<style lang="scss" scoped></style>
