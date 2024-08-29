<template>
    <div>
        <v-row>
            <v-col cols="12" sm="6">
                <AuthUploadPhotoCard :image="user?.verification_cards?.status == 'pending' || user?.verification_cards?.status == 'verified' ? user?.verification_cards?.card_id_front : undefined"
                    :disabled="user?.verification_cards?.status == 'pending' ||user?.verification_cards?.status == 'verified'" @sendFile="receiveFront"
                    label="Enter photo of the front of card" />
            </v-col>
            <v-col cols="12" sm="6">
                <AuthUploadPhotoCard :image="user?.verification_cards?.status == 'pending' ||user?.verification_cards?.status == 'verified' ? user?.verification_cards?.card_id_back : undefined"
                    :disabled="user?.verification_cards?.status == 'pending' ||user?.verification_cards?.status == 'verified'" @sendFile="receiveBack"
                    label="Enter photo of the back of card" />
            </v-col>
            <v-col cols="12" sm="6" class="mx-auto mt-5">
                <v-btn :loading="loading" :disabled="user?.verification_cards?.status == 'pending' ||user?.verification_cards?.status == 'verified'" rounded="lg"
                    @click="sendUserVerification" block color="primary" class=" text-surface" height="50">
                    <span v-if="user?.verification_cards?.status == 'pending'">قيد المراجعه</span>
                    <span v-else-if="user?.verification_cards?.status == 'verified'">تم الموافقة</span>
                    <span v-else-if="user?.verification_cards?.status != null"> تم رفض التوثيق قم باعاده المحاوله </span>
                    <span v-else>ارسال</span>
                </v-btn>

            </v-col>
        </v-row>
    </div>
</template>

<script setup lang="ts">
import { useNotification } from '@kyvg/vue3-notification';
import type { User } from '~/interfaces/auth/auth.interface';
import type { ResponseWithValue } from '~/interfaces/response/response.interface';

const frontImg = ref<string | null>(null)
const backImg = ref<File | null>(null)
const { notify } = useNotification()
const loading = ref(false);


const authStore = useAuthStore();
const { profile } = useAuthStore();
const { user } = storeToRefs(authStore);

const receiveFront = (file: string) => {
    frontImg.value = file
}
const receiveBack = (file: File | null) => {
    backImg.value = file
}
const sendUserVerification = () => {
    if(!frontImg.value || !backImg.value) return 
    loading.value = true
    const fd = new FormData();
    if (frontImg.value) {
        fd.append('card_id_front', frontImg.value)
    }
    if (backImg.value) {
        fd.append('card_id_back', backImg.value)
    }

    useAppFetch<ResponseWithValue<User>>().eventUserVerificationAccount(fd).then((response) => {
        notify({
            type: 'success',
            title: response.meta.message
        })

        profile().then(() => {
            loading.value = false
        })

    })
    .catch((error)=>{
        SET_ERROR(error);
    })
    .finally(()=>{
        loading.value=false;
    })

}
</script>

<style scoped></style>