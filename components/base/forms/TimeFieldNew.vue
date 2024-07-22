<script setup lang="ts">
import VueDatePicker from "@vuepic/vue-datepicker";
import moment from "moment";

const makeOrderStore = useMakeOrderStore();
const { invalidInputs } = storeToRefs(makeOrderStore)
import { arEG } from 'date-fns/locale';
const props = defineProps([
  "modelValue",
  "required",
  "label",
  "placeholder",
  "isMultiple",
  "items",
  'disabled',
  'orderOptionValue'
]);
const emit = defineEmits(["update:modelValue"]);

const date = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
    return;
    const d = moment(value).format("LT");
    if (d === "Invalid date") {
      emit("update:modelValue", '');
      // date.value = "";
      return ""
    } else {
      emit("update:modelValue", d);
    }

    
  },
});

const format = (dateValue: Date) => {
  const day = dateValue.getDate();
  const month = dateValue.getMonth() + 1;
  const year = dateValue.getFullYear();

  return (date.value = `${year}-${month}-${day}`);
};

</script>
<template>
  <label class="text-h6 font-weight-medium">{{ props.label }}</label>
  <vue-date-picker v-model="date" text-input time-picker :is-24="false" :format-locale="arEG" format="h:mm a" :placeholder="props.placeholder" class="mt-1"
    :disabled='disabled'>
    <template #input-icon>
      <v-icon size="25" color="primary">mdi-clock-outline</v-icon>
    </template>
  </vue-date-picker>
  <div class="error-msg">
    <p class="msg" v-if="invalidInputs.includes(orderOptionValue.id)">
      requird
    </p>
  </div>
</template>

<style lang="scss">
.dp__main {
  width: 100%;
  background-color: #f6f6f6;

  &.grayTime {
    filter: opacity(40%);
  }
}

.dp__input_icon {
  left: 12px;
}

.dp__clear_icon {
  display: none;
}

.dp__input {
  height: 56px;
  border: none;
  outline: none;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
  background: transparent;
  border-radius: 8px;
  color: #6a6a6a;
}

.dp__input_icon_pad {
  padding-inline-start: 50px;
}

.v-locale--is-rtl {
  .dp__input_icon {
    left: unset;
    right: 12px;
  }
}

.error-msg {
  padding-inline: 16px;
  align-items: flex-end;
  display: flex;
  font-size: 0.75rem;
  font-weight: 400;
  grid-area: messages;
  letter-spacing: 0.0333333333em;
  line-height: normal;
  min-height: 22px;
  padding-top: 6px;
  overflow: hidden;
  justify-content: space-between;

  .msg {
    line-height: 12px;
    word-break: break-word;
    word-wrap: break-word;
    hyphens: auto;
    transition-duration: 150ms;
    color: rgb(var(--v-theme-error));
  }
}
</style>
