<template>
  <div>
    
    <div v-if="loading" class="d-flex justify-center align-center my-16">
      <v-progress-circular :size="50" color="primary" indeterminate></v-progress-circular>
    </div>
    <v-row>
      <v-col cols="12" sm="6" v-for="(doc, index) in documentsList">

        <AuthUploadPhotoCard :disabled="verificationStatus == 'pending' || verificationStatus == 'verified'" v-if="doc.type === 'image'" :image="documentsData[index].value"
          @send-file="(file: File) => addUploadedFile(file, index)" :label="doc.name" />

        <AuthUploadFileCard :disabled="verificationStatus == 'pending' || verificationStatus == 'verified'" v-if="doc.type === 'file'" :fileLink="documentsData[index].value"
          @send-file="(file: File) => addUploadedFile(file, index)" :label="doc.name" />

      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" sm="6" class="mx-auto mt-5">

        <v-btn v-if="!loading"  :loading="submitLoading" :disabled="verificationStatus == 'pending' || verificationStatus == 'verified'"
          rounded="lg" @click="sendUserVerification" block color="primary" class=" text-white" height="50">
          <span v-if="verificationStatus == 'pending'">{{ $t('review') }}</span>
          <span v-else-if="verificationStatus == 'verified'">{{ $t('accept') }}</span>
          <span v-else-if="verificationStatus != null"> {{ $t('rejected_verfication') }} </span>
          <span v-else>{{ $t('send') }}</span>
        </v-btn>


      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import type { SNDProvider } from "~/interfaces/auth/auth.interface";

import type {
  ResponseData,
  ResponseWithValue,
} from "~/interfaces/response/response.interface";
import type { Document } from "~/interfaces/provider/documents.interface";

const frontImg = ref<string | null>(null);
const backImg = ref<File | null>(null);
const submitLoading = ref(false);
const loading = ref(true);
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
const verificationStatus = computed(() => {


  if (!user.value.sndProvider) return null;

  const statsPending = user.value.sndProvider.verifications.filter(item => item.status == "pending")
  const statsVerified = user.value.sndProvider.verifications.filter(item => item.status == "verified")

  if (statsVerified.length) return 'verified';
  if (statsPending.length) return 'pending';
})

const fetchDocuments = () => {
  loading.value= true;
  useAppFetch<ResponseData<Document>>()
    .provider.eventGetVerificationAccountDocuments()
    .then((response) => {
      documentsList.value = response.data;
      response.data.forEach((doc) => {
        const ob: DocumentInput = {
          document: doc,
          value: null,
        };
        documentsData.value.push(ob);

      });

      for (const [index, data] of documentsData.value.entries()) {

        if (!user.value.sndProvider) continue;

        const isDocumentExists = user.value.sndProvider.verifications.filter(item => item.verification.id == data.document.id)

        if (isDocumentExists.length) {
          // @ts-ignore
          documentsData.value[index].value = isDocumentExists[0].native_value
        }
      }

      // user.value.sndProvider?.documents.forEach((item ,index) => {
      //     console.log(item.native_value)
      //   if (item.native_value) {
      //     documentsData.value[index].value = item.native_value;

      //   }
      // });
    }).finally(()=>{
      loading.value=false
    })
};

const addUploadedFile = (file: File, index: number) => {
  documentsData.value[index].value = file;
};

const sendUserVerification = () => {

  // if (!frontImg.value || !backImg.value) return
  submitLoading.value = true
  const fd = new FormData();


  for (const [index, data] of documentsData.value.entries()) {

    if (!data.value) continue;


    fd.append(`verification_id[${index}]`, data.document.id.toString())
    fd.append(`native_value[${index}]`, data.value)

  }


  // if (frontImg.value) {
  // }
  // if (backImg.value) {
  //   fd.append('card_id_back', backImg.value)
  // }

  useAppFetch<ResponseWithValue<SNDProvider>>().provider.eventVerificationAccount(fd).then((response) => {

    notifyAlert('success', response.meta.message)

    profile().then(() => {
      submitLoading.value = false
    })

  })
    .catch((error) => {
      SET_ERROR(error);
    })
    .finally(() => {
      loading.value = false;
    })

}

onMounted(() => {
  fetchDocuments();
});
</script>

<style scoped></style>
