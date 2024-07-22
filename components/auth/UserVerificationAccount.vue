<template>
    <div>
        <v-row>
            <v-col cols="12" md="6">
                <AuthUploadPhotoCard @sendFile="receiveFront" label="Enter photo of the front of card" />
            </v-col>
            <v-col cols="12" md="6">
                <AuthUploadPhotoCard @sendFile="receiveBack" label="Enter photo of the back of card" />
            </v-col>
            <v-col cols="12" md="6" class="mx-auto mt-5">
                <v-btn @click="sendUserVerification" block color="primary" class=" text-surface"
                    height="45">send</v-btn>

            </v-col>
        </v-row>
    </div>
</template>

<script setup lang="ts">
const frontImg = ref<string | null>(null)
const backImg = ref<File | null>(null)

const receiveFront = (file:string) => {
    frontImg.value = file
}
const receiveBack = (file: File | null) => {
    backImg.value = file
}
const sendUserVerification = () => {
    const fd = new FormData();
    if (frontImg.value) {
        fd.append('card_id_front', frontImg.value)
    }
    if(backImg.value){
        fd.append('card_id_back',backImg.value)
    }

    useAppFetch().eventUserVerificationAccount(fd).then((response)=>{
        console.log(response)
    })

}
</script>

<style scoped></style>