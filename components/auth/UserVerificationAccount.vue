<template>
    <div>
        <v-row>
            <v-col cols="12" md="6">
                <AuthUploadPhotoCard @sendFile="receiveFile"  label="Enter photo of the front of card"/>
            </v-col>
            <v-col cols="12" md="6">
                <AuthUploadPhotoCard @sendFile="receiveFile" label="Enter photo of the back of card"/>
            </v-col>
            <v-col cols="12" md="6" class="mx-auto mt-5">
                <v-btn @click="sendUserVerification"  block color="primary" class=" text-surface" height="45">send</v-btn>

            </v-col>
        </v-row>
    </div>
</template>

<script setup lang="ts">
const frontImg=ref<File >
const receiveFile=(file:File|null)=>{
    console.log('FILE',file)


}
const sendUserVerification=()=>{
        const fd=new FormData();

    // useAppFetch<>().eventUserVerificationAccount()
}
</script>

<style scoped>

</style>