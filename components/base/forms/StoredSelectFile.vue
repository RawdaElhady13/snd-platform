<script setup>
const props = defineProps([
  "label",
  "placeholder",
  "modelValue",
  "required",
  "isMultiple",
  "items",
  "disabled",
  "orderOptionValue",
  "displayFile",
]);

const makeOrderStore = useMakeOrderStore();
const { invalidInputs } = storeToRefs(makeOrderStore);

const emit = defineEmits(["update:modelValue"]);
const data = ref([]);
const files = ref([]);
const base64 = ref([]);
const isDataSet = ref(false);

const uploadPhoto = computed({
  get() {
    return props.modelValue;
  },
  async set(value) {
    if (!Array.isArray(value)) {
      emit("update:modelValue", [value]);
      return;
    }
    emit("update:modelValue", [...value]);
    return;

    const ar = [];

    if (!Array.isArray(value)) {
      ar.push(await fileToBase64(value));
      emit("update:modelValue", ar);
      return;
    }

    value.forEach(async (item) => {
      ar.push(await fileToBase64(item));
    });

    emit("update:modelValue", ar);
  },
});
const uploadImage = async (value) => {
  if (!Array.isArray(value)) {
    files.value = await filesToBase64Images([value]);
    base64.value = await filesToBase64([value]);

    sendImagesToFormData();
    return;
  }
  files.value = [...(await filesToBase64Images(value)), ...files.value];
  base64.value = [...(await filesToBase64(value)), ...base64.value];
  sendImagesToFormData();
};
const removeImage = (index) => {
  files.value.splice(index, 1);
  data.value.splice(index, 1);
  base64.value.splice(index, 1);
  sendImagesToFormData();
};
const sendImagesToFormData = () => {
  emit("update:modelValue", [...base64.value]);
};

watch(props, (newValue) => {
  if (props.displayFile && !isDataSet.value) {
    isDataSet.value = true;
    files.value = [...props.displayFile];
    base64.value = [...props.displayFile];
  }
});
onMounted(() => {
  if (props.displayFile) {
    files.value = [...props.displayFile];
    base64.value = [...props.displayFile];
  }
});
</script>

<template>
  <label class="text-h6 font-weight-medium"
    >{{ label }}
    <v-icon color="error" size="10" v-if="required">mdi-asterisk</v-icon></label
  >
  <v-file-input
    v-if="!disabled"
    class="mt-1"
    variant="solo-filled"
    prepend-icon=""
    :label="placeholder"
    v-model="data"
    @update:model-value="uploadImage"
    :multiple="isMultiple"
    :readonly="disabled"
    :rules="[(v) => (!!v && v.length) || base64.length || 'required']"
  >
    <template v-slot:append-inner>
      <v-icon color="primary" icon="mdi mdi-upload"> </v-icon>
    </template>
  </v-file-input>

  <template v-for="(file, index) in files">
    <div class="file-box" v-if="!/jpg|gif|bmp|png|whatever/.test(file)">
      <v-chip
        size="x-large"
        closable
        @click:close="removeImage(index)"
        v-if="!disabled"
        color="primary"
      >
        <a :href="file" class="text-black" target="_blank">File</a></v-chip
      >
    </div>
    <div class="displayed-images" v-else>
      <div class="image-box">
        <v-btn
          v-if="!disabled"
          @click="removeImage(index)"
          icon="mdi-close"
          size="xxx-small"
          color="error"
          variant="text"
          class="delete-image-btn"
        >
          <v-icon size="20">mdi-close</v-icon>
        </v-btn>
        <v-img width="100%" height="100%" :src="file" class=""></v-img>
      </div>
    </div>
  </template>
</template>

<style scoped lang="scss">
.file-box {
  overflow: hidden;
  position: relative;
}

.displayed-images {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 100px;
  gap: 1rem;

  .image-box {
    box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
    border-radius: 8px;
    overflow: hidden;
    position: relative;
  }

  .delete-image-btn {
    position: absolute;
    top: 1%;
    left: 1%;
    z-index: 2;
  }
}
</style>
