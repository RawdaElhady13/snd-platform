<script setup lang="ts">
definePageMeta({
  layout: "auth-blank",
});
const resetPassword=ref('Reset Password')
</script>

<template>
  <v-sheet
    color="transparent"
    width="100%"
    min-height="100vh"
    class="d-flex align-center"
  >
    <v-container >
      <v-row>
        <v-col cols="12" md="6">
          <AuthFormCard :title="resetPassword" width="480px">
            <AuthResetPasswordForm />
          </AuthFormCard>
        </v-col>
      </v-row>
    </v-container>
  </v-sheet>
</template>

<style lang="scss" scoped></style>
