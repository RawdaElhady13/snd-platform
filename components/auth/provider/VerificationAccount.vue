<template>
  <div>
    <v-row>
      <v-col cols="12" sm="6" v-for="(doc, index) in documentsData">
        <AuthUploadPhotoCard
          v-if="doc.document.type === 'image'"
          :disabled="user.sndProvider?.documents[index]"
          :image="doc.value"
          @send-file="(file :File) => addUploadedFile(file, index)"
          :label="doc.document.name"
        />
        <AuthUploadFileCard
          v-if="doc.document.type === 'file'"
          :disabled="user.sndProvider?.documents[index]"
          @send-file="(file :File) => addUploadedFile(file, index)"
          :label="doc.document.name"
        />
      </v-col>

      <!-- <v-col cols="12" sm="6">
                <UserAuthUploadPhotoCard :image="fullUser?.verification_cards?.status == 'pending' ||fullUser?.verification_cards?.status == 'verified' ? fullUser?.verification_cards?.card_id_back : undefined"
                    :disabled="fullUser?.verification_cards?.status == 'pending' ||fullUser?.verification_cards?.status == 'verified'" @sendFile="receiveBack"
                    :label="$t('enter_back_card')" />
            </v-col> -->
      <!-- <v-col cols="12" sm="6" class="mx-auto mt-5">
                <v-btn :loading="loading" :disabled="fullUser?.verification_cards?.status == 'pending' ||fullUser?.verification_cards?.status == 'verified'" rounded="lg"
                    @click="sendUserVerification" block color="primary" class=" text-white" height="50">
                    <span v-if="fullUser?.verification_cards?.status == 'pending'">{{ $t('review') }}</span>
                    <span v-else-if="fullUser?.verification_cards?.status == 'verified'">{{ $t('accept') }}</span>
                    <span v-else-if="fullUser?.verification_cards?.status != null"> {{ $t('rejected_verfication') }} </span>
                    <span v-else>{{ $t('send') }}</span>
                </v-btn>

            </v-col> -->
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { useNotification } from "@kyvg/vue3-notification";
import type { SNDProvider } from "~/interfaces/auth/auth.interface";

import type {
  ResponseData,
  ResponseWithValue,
} from "~/interfaces/response/response.interface";
import type { Document } from "~/interfaces/provider/documents.interface";

const frontImg = ref<string | null>(null);
const backImg = ref<File | null>(null);
const loading = ref(false);
const documentsList = ref<Document[]>([]);
interface DocumentInput {
  document: Document;
  value: File | null;
}
const documentsData = ref<DocumentInput[]>([]);

const authStore = useAuthStore();
const { profile } = useAuthStore();
const { user } = storeToRefs(authStore);
type UserType = "user" | "provider";
const userType = ref<UserType>("provider");

definePageMeta({ middleware: ["auth", "snd-provider"] });

const fetchDocuments = () => {
  useAppFetch<ResponseData<Document>>()
    .provider.eventDocuments()
    .then((response) => {
      documentsList.value = response.data;
      response.data.forEach((doc) => {
        const ob: DocumentInput = {
          document: doc,
          value: null,
        };
        documentsData.value.push(ob);
        
    });

documentsData.value.forEach((item,index)=>{
if(item.document.id == user.value.sndProvider?.documents[index].document.id){
    documentsData.value[index].value = user.value.sndProvider.documents[index].native_value
}
})
    // user.value.sndProvider?.documents.forEach((item ,index) => {
    //     console.log(item.native_value)
    //   if (item.native_value) {
    //     documentsData.value[index].value = item.native_value;
     
    //   }
    // });
    });
};

const addUploadedFile = (file: File, index: number) => {
  documentsData.value[index].value = file;
};

// const receiveFront = (file: string) => {
//     frontImg.value = file
// }
// const receiveBack = (file: File | null) => {
//     backImg.value = file
// }
// const sendUserVerification = () => {
//     if(!frontImg.value || !backImg.value) return
//     loading.value = true
//     const fd = new FormData();
//     if (frontImg.value) {
//         fd.append('card_id_front', frontImg.value)
//     }
//     if (backImg.value) {
//         fd.append('card_id_back', backImg.value)
//     }

//     useAppFetch<ResponseWithValue<User>>().user.eventVerificationAccount(fd).then((response) => {

//         notifyAlert('success', response.meta.message)

//         profile().then(() => {
//             loading.value = false
//         })

//     })
//     .catch((error)=>{
//         SET_ERROR(error);
//     })
//     .finally(()=>{
//         loading.value=false;
//     })

// }

onMounted(() => {
  fetchDocuments();
  console.log(documentsData.value)
});
</script>

<style scoped></style>
