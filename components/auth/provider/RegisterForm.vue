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
const step_1_Ids = [
  "provider_name",
  "phone_number",
  "company_name",
  "email",
  "password",
  "confirm_password",
];
const step_2_Ids = [
  "country_code",
  "city_id",
  "service_id",
  "provider_service_sub",
];
definePageMeta({ middleware: ["snd-provider"] });

const stepValue = ref(1);
const serviceList = ref<Parent[]>([]);
const subServiceList = ref<UserServicesList[]>([]);
const storedSubServiceList = ref<UserServicesList[]>([]);
// const filterSubServiceList = ref<UserServicesList[]>([]);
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
const filterSubServiceList = computed(() => {


  const ids = storedSubServiceList.value.map(item => item.id);

  
  return subServiceList.value.filter((item) => {

   item.id.toString().includes()

  });
});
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
      
      subServiceList.value =response.data;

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
  // formData.value.service_id = null;
  fetchSubServices();

};
const changeSubService = (
  values: UserServicesList | UserServicesList[] | null) => {
  if (!values) return;
  if (Array.isArray(values)) {
    storedSubServiceList.value = [...values];
    return;
  }

  storedSubServiceList.value = [values];

//    filterSubServiceList.value =storedSubServiceList.value.filter((item) => {
//      item != values;
// });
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

  for (const [index, doc] of documentsData.value.entries()) {
    if (doc.document.is_required && !doc.value) return;
  }

  loading.value = true;

  const deviceToken = await getDeviceToken();

  const fd = new FormData();

  for (const name in formData.value) {
    if (name === "device_token") {
      fd.append(name, deviceToken);
      continue;
    }
    // if (name === "service_id") {
    //   if (formData.value["service_id"]) {
    //     fd.append("service_id[]", formData.value.service_id);
    //   }
    //   continue;
    // }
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
    if (name === "service_id") {
      if (formData.value.service_id) {
        //@ts-ignore
        for (const [index, item] of formData.value.service_id.entries()) {
          fd.append(`service_id[${index}]`, item);
        }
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

const generateRandomInputName = () => {
  return "random-name-" + (Math.floor(Math.random() * 10000000) + 1);
};

const goNextStep = async (next: Function) => {
  if (!formRef.value) return;
  //@ts-ignore
  const { valid, errors } = await formRef.value.validate();
  console.log(errors);

  // if (!valid) return;

  let isStep_1_valid = true;
  let isStep_2_valid = true;
  let isStep_3_valid = true;

  for (const [index, errorItem] of errors.entries()) {
    if (step_1_Ids.includes(errorItem.id)) {
      isStep_1_valid = false;
    }
    if (step_2_Ids.includes(errorItem.id)) {
      isStep_2_valid = false;
    }
  }

  if (stepValue.value == 0 && !isStep_1_valid) return;
  if (stepValue.value == 1 && !isStep_2_valid) return;

  ++stepValue.value;
  console.log("is_step_one_valid", isStep_1_valid);
  console.log("is_step_two_valid", isStep_2_valid);
  console.log("step", stepValue.value);
  next();

  // if (stepValue.value < 2) {
  //   if (!formRef.value) return;
  //   //@ts-ignore
  //   const { valid } = await formRef.value.validate();

  //   if (!valid) return;

  //   next();
  //   stepValue.value += 1;
  // }
};
const goPrevStep = async (prev: Function) => {
  stepValue.value--;

  prev();
};
onMounted(() => {
  fetchContries();
  fetchServices();
  getLocation();
  fetchDocuments();
});
</script>

<template>
  <v-form ref="formRef" autocomplete="false" @submit.prevent="onSubmit">
    <input autocomplete="on" type="email" class="dummy-input" id="email" />
    <input autocomplete="on" type="password" class="dummy-input" />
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
            v-if="stepValue >= 0"
            complete-icon="mdi-check"
            complete
            color="primary"
          ></v-stepper-item>
          <v-stepper-item v-else color="primary"></v-stepper-item>
          <v-divider></v-divider>
          <v-stepper-item
            v-if="stepValue >= 1"
            complete-icon="mdi-check"
            complete
            color="primary"
          ></v-stepper-item>
          <v-stepper-item v-else color="primary"></v-stepper-item>
          <template v-if="documentList.length">
            <v-divider></v-divider>
            <v-stepper-item color="primary"></v-stepper-item>
          </template>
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
                <label for="company_name" class="font-weight-medium"
                  >{{ $t("company_name") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  id="company_name"
                  v-model="formData.company_name"
                  autocomplete="on"
                  variant="solo-filled"
                  type="text"
                  :rules="[(v: any) => !!v || $t('required_comapny_name'), validationRules.name]"
                  :placeholder="$t('company_name')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
              <!-- provider_NAME -->
              <v-col cols="12" md="6">
                <label for="provider_name" class="font-weight-medium"
                  >{{ $t("provider_name") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  id="provider_name"
                  v-model="formData.name"
                  autocomplete="on"
                  variant="solo-filled"
                  type="text"
                  :rules="[(v: any) => !!v || $t('provider_name_condition'), validationRules.name]"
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
                  id="phone_number"
                  :country-no-change="true"
                  :country="selectedCountry"
                  v-model="formData.phone_number"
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
                  id="email"
                  v-model="formData.email"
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
                  id="password"
                  v-model="formData.password"
                  autocomplate="on"
                  :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append-inner="showPassword = !showPassword"
                  variant="solo-filled"
                  :type="showPassword ? 'text' : 'password'"
                  :rules="[(v: any) => !!v || $t('password_required'), validationRules.min]"
                  :placeholder="$t('password')"
                  class="mt-1"
                ></v-text-field>
              </v-col>
              <!-- CONFIRM PASSWORD -->
              <v-col cols="12" md="6">
                <label for="confirm_password" class="font-weight-medium"
                  >{{ $t("confirm_password") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-text-field
                  id="confirm_password"
                  v-model="confirmPassword"
                  :append-inner-icon="
                    showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'
                  "
                  @click:append-inner="
                    showConfirmPassword = !showConfirmPassword
                  "
                  variant="solo-filled"
                  autocomplate="on"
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
                <label for="service_id" class="font-weight-medium"
                  >{{ $t("provider_service") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  id="service_id"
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
                <label for="provider_service_sub" class="font-weight-medium"
                  >{{ $t("provider_sub_service") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  id="provider_service_sub"
                  autocomplete="off"
                  v-model="formData.service_id"
                  :items="[...filterSubServiceList,...subServiceList]"
                  item-value="id"
                  item-title="name"
                  variant="solo-filled"
                  :placeholder="$t('provider_sub_service')"
                  class="mt-1"
                  :rules="[(v: any) => !!v || $t('provider_sub_service_required')]"
                  :no-data-text="$t('provider_service_msg')"
                  multiple
                  color="primary"
                  :return-object="true"
                  @update:model-value="changeSubService"
                ></v-select>
              </v-col>

              <!-- COUNTRY -->
              <v-col cols="12" md="6">
                <label for="country_code" class="font-weight-medium"
                  >{{ $t("provider_country") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  id="country_code"
                  autocomplete="off"
                  v-model="formData.country_code"
                  @update:model-value="countryChanged"
                  :items="countries"
                  item-value="country_code"
                  item-title="name"
                  variant="solo-filled"
                  :rules="[(v: any) => !!v || $t('required_country')]"
                  :placeholder="$t('provider_country')"
                  class="mt-1"
                ></v-select>
              </v-col>

              <!-- CITY -->
              <v-col cols="12" md="6">
                <label for="city_id" class="font-weight-medium"
                  >{{ $t("provider_city") }}
                  <v-icon color="error" size="10">mdi-asterisk</v-icon></label
                >
                <v-select
                  id="city_id"
                  autocomplete="off"
                  v-model="formData.city_id"
                  :no-data-text="$t('select_country')"
                  :items="selectedCountry?.cities"
                  item-value="id"
                  item-title="name"
                  variant="solo-filled"
                  :rules="[(v: any) => !!v || $t('select_city')]"
                  :placeholder="$t('provider_city')"
                  class="mt-1"
                ></v-select>
              </v-col>

              <template v-if="!documentList.length">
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
              </template>
            </v-row>
          </v-stepper-window-item>
          <v-stepper-window-item v-if="documentList.length">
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
            <v-btn @click="goNextStep(next)"> {{ $t("next") }} </v-btn>
          </template>
          <template v-slot:prev>
            <v-btn @click="goPrevStep(prev)"> {{ $t("prev") }} </v-btn>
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
