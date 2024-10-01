<script setup lang="ts">
import { useNotification } from "@kyvg/vue3-notification";
import type { ResponseData } from "~/interfaces/response/response.interface";
import type { Country } from "~/interfaces/shared/shared.interface";
import { brand } from "~/core/manager/AssetsManager";
import type { AuthResponse } from "~/interfaces/response/response.interface";
import type { Document } from "~/interfaces/provider/documents.interface";
import type { SNDProvider } from "~/interfaces/auth/auth.interface";
import type {
  Parent,
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface";

const countries = ref<Country[]>([]);
const selectedCountry = ref<Country | null>(null);
const authStore = useAuthStore();

const { user, authError } = storeToRefs(authStore);

const { update, completeData, logout } = useAuthStore();
const updateBtnLoading = ref(false);
// interface EditUserFormData {
//   email: null | string;
//   name: null | string;
//   company_name: null | string;
//   business_type:null | string,
//   service_id: null | string;
//   phone_number: null | string;
//   country_code: null | string;
//   city_id: null | number;
//   password: null | string;
// }

const formData = ref({
  email: null,
  name: null,
  company_name: null,
  business_type: "individual",
  service_id: null,
  phone_number: null,
  country_code: null,
  city_id: null,
  password: null,
  device_token: "",
});
const confirmedPassword = ref(null);
const deleteMessage = ref(null);
const messageInput = ref(null);
const companyNameCheck = ref(false);

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const { t } = useI18n();

const imageUrl = ref("");
const file = ref<File | null>(null);
const userEditFormRef = ref(null);
const loading = ref(false);
const dialogActivation = ref(false);
type UserType = "user" | "provider";
const userType = ref<UserType>("provider");
const provider_service_id = ref(null);
const serviceList = ref<Parent[]>([]);
const subServiceList = ref<UserServicesList[]>([]);
  const documentList = ref<Document[]>([]);

  interface DocumentInput {
  document: Document;
  value: File | null;
}
const documentsData = ref<DocumentInput[]>([]);

const validationRules = ref({
  required: (v: any) => !!v || t("required"),
});
const userEditFormValidation = {
  required: (v: any) => !!v || t("required"),
  min: (v: any) => v.length >= 4 || t("at_least_four_char"),
  match: (v: any) => v == formData.value.password || t("password_match"),
  name: (v: any) => v.length >= 2 || t("name_condition"),
};

const fetchCountries = async () => {
  await useAppFetch<ResponseData<Country>>()
    .shared.eventGetCountries()
    .then((response) => {
      countries.value = response.data;
    });
};
const setData = () => {
  if (user.value.sndProvider) {
    formData.value.email = user.value.sndProvider.email;
    formData.value.name = user.value.sndProvider.name;
    formData.value.company_name = user.value.sndProvider.company_name;
    formData.value.phone_number = user.value.sndProvider.phone_number;
    formData.value.country_code = user.value.sndProvider.country_code;

    if (user.value.sndProvider.cities && user.value.sndProvider.cities.length) {
      formData.value.city_id = user.value.sndProvider.cities[0].id;
    }
  }
  countryChanged(formData.value.country_code);
};

const countryChanged = (value: string | null) => {
  const country = countries.value.find(
    (country) => country.country_code == value
  );
  if (country) {
    selectedCountry.value = country;
  }
  if (!user.value.sndProvider?.complete_data) {
    formData.value.city_id = null;
  }
};

const editFormSubmit = async () => {
  if (!userEditFormRef.value) return;
  // @ts-ignore
  const { valid } = await userEditFormRef.value?.validate();
  if (!valid) return;

  const fd = new FormData();
  for (const name in formData.value) {
    if (name == "password") continue;
    if (name == "email") continue;
    if (name === "service_id") continue;
    if (name === "device_token") continue;
    if (name === "business_type") continue;

    if (name == "company_name") {
      if (user.value.sndProvider?.company_name) {
        // @ts-ignore
        fd.append(name, formData.value[name]);
      }
      continue;
    }
    // @ts-ignore
    fd.append(name, formData.value[name]);
  }
  if (file.value) {
    fd.append("avatar_path", file.value);
  }
  updateBtnLoading.value = true;

  update(fd).then(() => {
    updateBtnLoading.value = false;
    if (authError.value && !authError.value.success) {
      notifyAlert("error", authError.value.error.message);
      return;
    }
    notifyAlert("success", t("success_updated_notification"));
  });
};
const completeFormData = async () => {
  if (!userEditFormRef.value) return;
  // @ts-ignore
  const { valid } = await userEditFormRef.value?.validate();
  if (!valid) return;

  const deviceToken = await getDeviceToken();
  const fd = new FormData();
  for (const name in formData.value) {
    if (name == "email") continue;
    if (name === "device_token") {
      fd.append(name, deviceToken);
      continue;
    }
    if (name == "company_name") {
      if (
        user.value.sndProvider?.company_name ||
        formData.value["company_name"]
      ) {
        // @ts-ignore
        fd.append(name, formData.value[name]);
      }
      continue;
    }
    if (name === "business_type") {
      if (companyNameCheck.value) {
        fd.append("business_type", "company");
      } else {
        fd.append("business_type", "individual");
      }
      continue;
    }
    if (name === "city_id") {
      if (formData.value["city_id"]) {
        fd.append("city_id[]", formData.value.city_id);
      }
      continue;
    }
    if(name === 'service_id'){
      if( formData.value.service_id){
         //@ts-ignore
        for (const [index,item] of formData.value.service_id.entries()){
          fd.append(`service_id[${index}]`,item)
        }
      }
      continue;
    }
    // @ts-ignore
    fd.append(name, formData.value[name].toString());
  }
  if (documentList.value.length) {
    documentsData.value.forEach((item, index) => {
      if (item.value) {
        //@ts-ignore
        fd.append(`document_id[${index}]`, item.document.id);
        //@ts-ignore
        fd.append(`native_value[${index}]`, item.value);
      }
    });
  }

  if (file.value) {
    fd.append("avatar_path", file.value);
  }
  updateBtnLoading.value = true;
  completeData(fd).then(() => {
    updateBtnLoading.value = false;
    if (authError.value && !authError.value.success) {
      notifyAlert("error", authError.value.error.message);
      return;
    }

    notifyAlert("success", t("success_updated_notification"));
  });
};
const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (!!!target.files?.length) return;

  file.value = target.files[0];

  imageUrl.value = await fileToBase64Image(file.value);
};
const deleteProfile = async () => {
  //@ts-ignore
  // await messageInput.value.validate();
  // if (!deleteMessage.value) return;

  const fd = new FormData();
  if (deleteMessage.value) {
    fd.append("message", deleteMessage.value);
  }

  loading.value = true;
  useAppFetch<AuthResponse<SNDProvider>>()
    [userType.value].eventDeleteProfile(fd)
    .then((response) => {
      notifyAlert("success", response.meta.message);
      loading.value = false;
      dialogActivation.value = false;
      setTimeout(() => {  
        logout();
        replaceTo('/auth/login');
      }, 300);
    })
    .catch((error) => {
      loading.value = false;
      dialogActivation.value = false;
      SET_ERROR(error);
    });
   
};

const fetchServices = () => {
  useAppFetch<UserServicesListResponse>()
    .shared.eventGetServicesParents()
    .then((response) => {
      response.data.forEach((item) => {
        const ar = serviceList.value.filter(
          (storedItem) => storedItem.id == item.parent.id
        );
        if (!ar.length) {
          serviceList.value.push(item.parent);
        }
      });
    });
};

const fetchSubServices = () => {
  if (!provider_service_id.value) return;
  subServiceList.value = [];
  useAppFetch<UserServicesListResponse>()
    .shared.eventGetServicesChildOfParent(provider_service_id.value)
    .then((response) => {
      subServiceList.value = response.data;
    });
};
const changeService = (value: string | null) => {
  formData.value.service_id = null;
  fetchSubServices();
};
const fetchDocuments = () => {
  useAppFetch<ResponseData<Document>>()
    .provider.eventDocuments()
    .then((response) => {
      documentList.value = response.data;

      response.data.forEach((doc) => {
        const ob: DocumentInput = {
          document: doc,
          value: null,
        };

        documentsData.value.push(ob);
      });
    });
};
const addUploadedFile = (file: File, index: number) => {
  documentsData.value[index].value = file;
};

onMounted(() => {
  fetchCountries().then(() => {
    setData();
  });

  fetchServices();
  fetchDocuments();
});
</script>

<template>
  <v-form ref="userEditFormRef" @submit.prevent="editFormSubmit">
    <input autocomplete="on" type="email" class="dummy-input" />
    <input autocomplete="on" type="password" class="dummy-input" />
    <div
      class="d-flex flex-column flex-md-row align-md-center py-10 ga-6 justify-space-between align-start"
    >
      <div class="d-flex ga-6 align-center font-weight-medium text-h6">
        <div class="user-profile">
          <v-avatar class="d-flex align-end" size="80">
            <v-img :lazy-src="brand.avatar" :src="imageUrl"> </v-img>
            <div
              class="position-absolute d-flex justify-center align-center camera-icon"
            >
              <v-icon size="17" color="white" class="">mdi-camera</v-icon>
            </div>
            <input
              class="file"
              accept="image/png, image/jpeg, image/jpg"
              type="file"
              @change="handleFileUpload"
            />
          </v-avatar>
        </div>
        <!-- <div class="d-flex align-center ga-3">
          {{ user.sndProvider?.name }}
          <v-icon v-if="user.sndProvider?.verification_cards?.status == 'approved'" size="20"
            color="blue">mdi-check-decagram</v-icon>
        </div> -->
      </div>

      <BaseConfirmActionDialog
        @confirm="deleteProfile"
        :loading="loading"
        v-model="dialogActivation"
      >
        <template v-slot:delete-message>
          <v-text-field
            ref="messageInput"
            v-model="deleteMessage"
            variant="solo-filled"
            density="compact"
            class="mb-4"
            :placeholder="$t('tell_us_why')"
          ></v-text-field>
        </template>
        <template v-slot="activatorProps">
          <v-btn
            v-bind="activatorProps"
            size="large"
            rounded="lg"
            color="red"
            append-icon="mdi-trash-can-outline"
            >{{ $t("delete_account") }}</v-btn
          >
        </template>
      </BaseConfirmActionDialog>
    </div>

    <v-row>
      <!-- COMPANY_NAME_CHECK -->
      <v-col cols="12" v-if="!user.sndProvider?.complete_data">
        <v-checkbox
          density="compact"
          :hide-details="true"
          color="primary"
          v-model="companyNameCheck"
          :label="$t('company_name_check')"
          class="font-weight-bold text-on-surface"
        ></v-checkbox>
        <v-divider
          length="140"
          color="primary"
          thickness="1"
          opacity="25"
        ></v-divider>
      </v-col>
      <!-- COMPANY_NAME -->
      <v-col
        cols="12"
        sm="6"
        v-if="user.sndProvider?.company_name || companyNameCheck"
      >
        <label class="font-weight-medium">{{ $t("company_name") }}</label>
        <v-text-field
          :rules="[userEditFormValidation.required]"
          v-model="formData.company_name"
          type="text"
          variant="solo-filled"
          class="mt-1"
        ></v-text-field>
      </v-col>

      <!-- Name -->
      <v-col cols="12" sm="6">
        <label class="font-weight-medium">{{ $t("name") }}</label>
        <v-text-field
          :rules="[userEditFormValidation.required]"
          v-model="formData.name"
          type="text"
          variant="solo-filled"
          class="mt-1"
        ></v-text-field>
      </v-col>
      <v-col cols="12" ></v-col>  
      <!-- EMAIL -->
      <v-col cols="12" sm="6">
        <label class="font-weight-medium">{{ $t("email") }}</label>
        <v-text-field
          v-model="formData.email"
          :disabled="!!user.sndProvider?.email"
          class="mt-1"
          type="email"
          width="100%"
          placeholder="triosnd@gmail.com"
          variant="solo-filled"
        ></v-text-field>
      </v-col>

      <!-- COUNTRY -->
      <v-col cols="12" sm="6">
        <label class="font-weight-medium">{{ $t("country") }}</label>
        <v-select
          :disabled="user.sndProvider?.complete_data"
          @update:model-value="countryChanged"
          v-model="formData.country_code"
          :items="countries"
          item-value="country_code"
          class="mt-1"
          variant="solo-filled"
          item-title="name"
          :placeholder="$t('country')"
          menu-icon="mdi-chevron-down"
        >
        </v-select>
      </v-col>

      <!-- CITIES -->
      <v-col cols="12" sm="6">
        <label>{{ $t("city") }}</label>
        <v-select
        
          v-model="formData.city_id"
          :items="selectedCountry?.cities"
          :placeholder="$t('city')"
          class="mt-1"
          variant="solo-filled"
          item-title="name"
          :rules="[userEditFormValidation.required]"
          item-value="id"
          :no-data-text="$t('select_country')"
        ></v-select>
      </v-col>

      <!-- Phone Number -->
      <v-col cols="12" sm="6">
        <label class="font-weight-medium">{{ $t("phone_number") }}</label>
        <BaseFormsPhoneField
          :required="false"
          :disabled="!!user.sndProvider?.phone_number"
          :country-no-change="true"
          :country="selectedCountry"
          v-model="formData.phone_number"
          variant="solo-filled"
          :placeholder="$t('phone_number')"
          class="mt-1"
        >
        </BaseFormsPhoneField>
      </v-col>

      <template v-if="!user.sndProvider?.complete_data">
        <!-- Provider_service -->
        <v-col cols="12" md="6">
          <label class="font-weight-medium"
            >{{ $t("provider_service") }}</label
          >
          <v-select
            autocomplete="off"
            v-model="provider_service_id"
            @update:model-value="changeService"
            :items="serviceList"
            item-value="id"
            item-title="name"
            variant="solo-filled"
            :placeholder="$t('provider_service')"
            class="mt-1"
            :rules="[(v: any) => !!v || $t('provider_service_required')]"
          ></v-select>
        </v-col>
        <!-- PROVIDER_SUB_SERVICE -->
        <v-col cols="12" md="6">
          <label class="font-weight-medium"
            >{{ $t("provider_sub_service") }}
           </label
          >
          <v-select
            autocomplete="off"
            v-model="formData.service_id"
            :items="subServiceList"
            item-value="id"
            item-title="name"
            variant="solo-filled"
            :placeholder="$t('provider_sub_service')"
            class="mt-1"
            :rules="[(v: any) => !!v || $t('provider_sub_service_required')]"
            :no-data-text="$t('provider_service_msg')"
            multiple 
            color="primary"
          ></v-select>
        </v-col>

        <!-- PASSWORD -->
        <v-col cols="12" sm="6">
          <label class="font-weight-medium">{{ $t("password") }}</label>
          <v-text-field
            v-model="formData.password"
            :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            @click:append-inner="showPassword = !showPassword"
            variant="solo-filled"
            :type="showPassword ? 'text' : 'password'"
            class="mt-1"
            :placeholder="$t('password')"
            :rules="[
              userEditFormValidation.required,
              userEditFormValidation.min,
            ]"
          ></v-text-field>
        </v-col>
        <!-- CONFIRM_PASSWORD -->
        <v-col cols="12" sm="6">
          <label class="font-weight-medium">{{ $t("confirm_password") }}</label>
          <v-text-field
            v-model="confirmedPassword"
            :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
            @click:append-inner="showConfirmPassword = !showConfirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            class="mt-1"
            variant="solo-filled"
            :placeholder="$t('confirm_password')"
            :rules="[
              userEditFormValidation.required,
              userEditFormValidation.match,
            ]"
          ></v-text-field>
        </v-col>
        <!-- Documents -->
        <template v-if="documentList.length">
          <v-col cols="12" md="6" v-for="(doc, index) in documentList">
            <AuthUploadPhotoCard
              v-if="doc.type === 'image'"
              @send-file="(file) => addUploadedFile(file, index)"
              :label="doc.name"
              :required="doc.is_required"
            >
            </AuthUploadPhotoCard>
            <AuthUploadFileCard
              v-if="doc.type === 'file'"
              @send-file="(file) => addUploadedFile(file, index)"
              :label="doc.name"
              :required="doc.is_required"
            />
          </v-col>
        </template>
      </template>

      <!-- BUTTON -->
      <v-col
        v-if="user.sndProvider?.complete_data"
        cols="12"
        sm="7"
        class="mx-auto"
      >
        <v-btn
          rounded="lg"
          :disabled="updateBtnLoading"
          color="primary"
          type="submit"
          block
          class="text-white mt-5"
          height="55"
          :loading="updateBtnLoading"
          >{{ $t("save") }}
        </v-btn>
      </v-col>
      <v-col v-else cols="12" sm="7" class="mx-auto">
        <v-btn
          @click="completeFormData"
          rounded="lg"
          :disabled="updateBtnLoading"
          color="primary"
          type="button"
          block
          class="text-white mt-5"
          height="55"
          :loading="updateBtnLoading"
          >{{ $t("complete_data") }}
        </v-btn>
      </v-col>
    </v-row>
  </v-form>
</template>

<style scoped lang="scss">
.user-profile {
  position: relative;

  .file {
    width: 100%;
    height: 100%;
    position: absolute;
    opacity: 0;
  }
}

.camera-icon {
  width: 100%;
  height: 35%;
  background-color: #00000050;
  padding-bottom: 5%;
}
</style>
