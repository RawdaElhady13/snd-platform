<script setup lang="ts">
import { SharedRoutes } from "~/core/manager/RoutesManager";
import type { ResponseData } from "~/interfaces/response/response.interface";
import type { Country } from "~/interfaces/shared/shared.interface";
import type { Document } from "~/interfaces/provider/documents.interface";
import type {
  Parent,
  UserServicesList,
  UserServicesListResponse,
} from "~/interfaces/user/services-list/servicesList.interface";

const { register } = useAuthStore();
const authStore = useAuthStore();
const localePath = useLocalePath();

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const companyNameCheck = ref(false);
const termsCheck = ref(false);
const tipsCheck = ref(false);

const serviceList = ref<Parent[]>([]);
const subServiceList = ref<UserServicesList[]>([]);
const documentList = ref<Document[]>([]);
// const selectedParentService = ref<Parent | null>(null);
interface DocumentInput {
  document: Document;
  value: File | null;
}
const documentsData = ref<DocumentInput[]>([]);
const countries = ref<Country[]>([]);
const formRef = ref(null);
const provider_service_id = ref(null);
const formData = ref({
  name: null,
  phone_number: null,
  device_version: 12,
  device_type: "web",
  business_type: "individual",
  company_name: null,
  city_id: null,
  service_id: null,
  device_token: "",
  country_code: null,
  password: null,
  email: null,
  lat: "0",
  lng: "0",
});
const confirmPassword = ref(null);
const selectedCountry = ref<Country | null>(null);
const loading = ref(false);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const { t } = useI18n();

const fetchContries = () => {
  useAppFetch<ResponseData<Country>>()
    .shared.eventGetCountries()
    .then((response) => {
      countries.value = response.data;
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

const changeService = (value: string | null) => {
  formData.value.service_id = null;
  fetchSubServices();
};

const countryChanged = (value: string | null) => {
  formData.value.city_id = null;
  const ar = countries.value.filter(
    (item) => item.country_code == formData.value.country_code
  );

  if (!!ar.length) {
    selectedCountry.value = ar[0];
  }
};
const validationRules = {
  required: (v: any) => !!v || "Field is required",
  min: (v: any) => v.length >= 4 || t("at_least_four_char"),
  email: (v: any) => v.match(emailRegex) || "invalid email",
  name: (v: any) => v.length >= 2 || t("name_condition"),
};
const onSubmit = async () => {
  if (!formRef.value) return;
  //@ts-ignore
  const { valid } = await formRef.value.validate();

  if (!valid) return;

  loading.value = true;

  const deviceToken = await getDeviceToken();

  const fd = new FormData();

  for (const name in formData.value) {
    if (name === "device_token") {
      fd.append(name, deviceToken);
      continue;
    }
    if (name === "service_id") {
      if (formData.value["service_id"]) {
        fd.append("service_id[]", formData.value.service_id);
      }
      continue;
    }
    if (name === "city_id") {
      if (formData.value["city_id"]) {
        fd.append("city_id[]", formData.value.city_id);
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
    if (name === "company_name") {
      if (companyNameCheck.value && formData.value[name]) {
        fd.append(name, formData.value[name]);
      }
      continue;
    }
    //@ts-ignore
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

  register(fd).then(() => {
    if (authStore.isLoggedIn) {
      replaceTo(SharedRoutes.home);
    }
    loading.value = false;
  });
};

const getLocation = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      // console.log('lat', position.coords.latitude)
      // console.log('lng', position.coords.longitude)
      formData.value.lat = position.coords.latitude.toString();
      formData.value.lng = position.coords.longitude.toString();
    });
  } else {
    // Geolocation is not supported by this browser.
  }
};
const addUploadedFile = (file: File, index: number) => {
  documentsData.value[index].value = file;
};

const stepValue = ref(0);

const setStepValue = async (next: Function) => {
  if (!formRef.value) return;
  //@ts-ignore
  const {valid, errors } = await formRef.value.validate();
  console.log(errors)

  // if (!valid) return;

  if (stepValue.value >= 0) {

    for(const [index, data] of errors.entries()) {
      console.log(data.id)
    }
    // if
    if (!formData.value.name) return;
    if (!formData.value.phone_number) return;
    if (!formData.value.email) return;
    if (!formData.value.password) return;
  }

  next();

  if (stepValue.value < 2) {
    if (!formRef.value) return;
  //@ts-ignore
  const { valid } = await formRef.value.validate();

  if (!valid) return;

  next();
    stepValue.value += 1;
  }
};

onMounted(() => {
  fetchContries();
  fetchServices();
  getLocation();
  fetchDocuments();
});
</script>

<template>
  <v-form ref="formRef" @submit.prevent="onSubmit">
    <p
      v-if="authStore.authError && !authStore.authError.success"
      class="text-body-2 font-weight-bold text-error mb-2"
    >
      {{ authStore.authError.error.message }}
    </p>
    <v-stepper show-action elevation="0">
      <template v-slot:default="{ prev, next }">
        <v-stepper-header class="px-16 mx-16">
          <v-stepper-item
            v-if="stepValue >= 1"
            complete-icon="mdi-check"
            complete
            color="primary"
          ></v-stepper-item>
          <v-stepper-item v-else color="primary"></v-stepper-item>
          <v-divider></v-divider>
          <v-stepper-item
            v-if="stepValue == 2"
            complete-icon="mdi-check"
            complete
            color="primary"
          ></v-stepper-item>
          <v-stepper-item v-else color="primary"></v-stepper-item>
          <v-divider></v-divider>
          <v-stepper-item color="primary"></v-stepper-item>
        </v-stepper-header>

        <v-stepper-window class="pa-5">
          <v-stepper-window-item>
            <v-row>
              <!-- COMPANY_NAME_CHECK -->
              <v-col cols="12">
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
              <!-- COMPANT_NAME -->
              <v-col cols="12" md="6" v-if="companyNameCheck === true">
                <label for="comapny_name" class="font-weight-medium"
                  >{{ $t("company_name") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  id="comapny_name"
                  v-model="formData.company_name"
                  autocomplete="off"
                  variant="solo-filled"
                  type="text"
                  :rules="[(v: any) => !!v || $t('required_comapny_name') , validationRules.name]"
                  :placeholder="$t('company_name')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
              <!-- provider_NAME -->
              <v-col cols="12" md="6">
                <label for="provider-name" class="font-weight-medium"
                  >{{ $t("provider_name") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  id="provider-name"
                  v-model="formData.name"
                  autocomplete="off"
                  variant="solo-filled"
                  type="text"
                  :rules="[(v: any) => !!v || $t('provider_name_condition') , validationRules.name]"
                  :placeholder="$t('provider_name')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
              <v-col cols="12"></v-col>
              <!-- PHONE NUMBER -->
              <v-col cols="12" md="6">
                <label for="phone_number" class="font-weight-medium"
                  >{{ $t("phone_number")
                  }}<v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <BaseFormsPhoneField
                  :country-no-change="true"
                  :country="selectedCountry"
                  v-model="formData.phone_number"
                  id="phone_number"
                  variant="solo-filled"
                  :placeholder="$t('phone_number')"
                  class="mt-1"
                >
                </BaseFormsPhoneField>
              </v-col>
              <!-- EMAIL -->
              <v-col cols="12" md="6">
                <label for="email" class="font-weight-medium"
                  >{{ $t("email") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  style="display: none"
                  autocomplete="new-email"
                  name="dummy-email"
                ></v-text-field>
                <v-text-field
                  id="email"
                  v-model="formData.email"
                  autocomplete="off"
                  variant="solo-filled"
                  type="email"
                  :rules="[(v: any) => !!v || $t('email_required'), validationRules.email]"
                  :placeholder="$t('email')"
                  class="mt-1"
                ></v-text-field>
              </v-col>

              <!-- PASSWORD -->
              <v-col cols="12" md="6">
                <label for="password" class="font-weight-medium"
                  >{{ $t("password") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  v-model="formData.password"
                  :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append-inner="showPassword = !showPassword"
                  id="password"
                  variant="solo-filled"
                  :type="showPassword ? 'text' : 'password'"
                  :rules="[(v: any) => !!v || $t('password_required'), validationRules.min]"
                  :placeholder="$t('password')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
              <!-- CONFIRM PASSWORD -->
              <v-col cols="12" md="6">
                <label for="confirm-password" class="font-weight-medium"
                  >{{ $t("confirm_password") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  v-model="confirmPassword"
                  :append-inner-icon="
                    showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'
                  "
                  @click:append-inner="
                    showConfirmPassword = !showConfirmPassword
                  "
                  id="confirm-password"
                  variant="solo-filled"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  :rules="[(v: any) => !!v || $t('required_confirm_password'), v => v == formData.password || $t('password_match')]"
                  :placeholder="$t('confirm_password')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-stepper-window-item>
          <v-stepper-window-item>
            <v-row>
              <!-- PROVIDER_SERVICE -->
              <v-col cols="12" md="6">
                <label for="provider-service" class="font-weight-medium"
                  >{{ $t("provider_service") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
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
                  :rules="[(v:any)=> !!v || $t('provider_service_required')]"
                ></v-select>
              </v-col>
              <!-- PROVIDER_SUB_SERVICE -->
              <v-col cols="12" md="6">
                <label for="provider-service" class="font-weight-medium"
                  >{{ $t("provider_sub_service") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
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
                  :rules="[(v:any)=> !!v || $t('provider_sub_service_required')]"
                  :no-data-text="$t('provider_service_msg')"
                ></v-select>
              </v-col>

              <!-- COUNTRY -->
              <v-col cols="12" md="6">
                <label for="country" class="font-weight-medium"
                  >{{ $t("provider_country") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  autocomplete="off"
                  v-model="formData.country_code"
                  @update:model-value="countryChanged"
                  :items="countries"
                  item-value="country_code"
                  item-title="name"
                  id="country"
                  variant="solo-filled"
                  :rules="[(v: any) => !!v || $t('required_country')]"
                  :placeholder="$t('provider_country')"
                  class="mt-1"
                ></v-select>
              </v-col>

              <!-- CITY -->
              <v-col cols="12" md="6">
                <label for="city" class="font-weight-medium"
                  >{{ $t("provider_city") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  autocomplete="off"
                  v-model="formData.city_id"
                  :no-data-text="$t('select_country')"
                  :items="selectedCountry?.cities"
                  item-value="id"
                  item-title="name"
                  id="city"
                  variant="solo-filled"
                  :rules="[(v: any) => !!v || $t('select_city')]"
                  :placeholder="$t('provider_city')"
                  class="mt-1"
                ></v-select>
              </v-col>
            </v-row>
          </v-stepper-window-item>
          <v-stepper-window-item>
            <v-row>
              <template v-for="(doc, index) in documentList">
                <v-col cols="12" md="6">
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

              <v-col cols="12">
                <div class="d-flex flex-column no-details text-primary">
                  <!-- CHECK TERMS -->
                  <v-checkbox
                    density="compact"
                    :hide-details="true"
                    v-model="termsCheck"
                    color="primary"
                    :rules="[(v) => !!v || '']"
                    :label="$t('agree_conditions_1')"
                    required
                  ></v-checkbox>
                  <!-- CHECK TIPS -->
                  <v-checkbox
                    density="compact"
                    :hide-details="true"
                    v-model="tipsCheck"
                    color="primary"
                    :rules="[(v) => !!v || '']"
                    :label="$t('agree_condition_2')"
                    required
                    class="mt-4"
                  ></v-checkbox>
                </div>
              </v-col>
              <!-- SUBMIT BTN -->
              <v-col cols="12" md="7" class="mx-auto mt-5">
                <v-btn
                  :disabled="loading"
                  :loading="loading"
                  color="primary"
                  type="submit"
                  height="50"
                  rounded="lg"
                  class="text-white"
                  block
                >
                  {{ $t("confirm_register") }}
                </v-btn>
              </v-col>
            </v-row>
          </v-stepper-window-item>
        </v-stepper-window>

        <v-stepper-actions color="primary">
          <template v-slot:next>
            <v-btn @click="setStepValue(next)"> {{ $t("next") }} </v-btn>
          </template>
          <template v-slot:prev>
            <v-btn @click="prev"> {{ $t("prev") }} </v-btn>
          </template>
        </v-stepper-actions>
      </template>
    </v-stepper>
  </v-form>
</template>

<style>
.v-stepper-header {
  box-shadow: none !important;
}
</style>
