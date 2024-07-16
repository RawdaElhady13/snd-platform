<script setup lang="ts">
import VueDatePicker from "@vuepic/vue-datepicker";
import VueTimepicker from "vue3-timepicker";

const makeOrderStore = useMakeOrderStore();
const { invalidInputs } = storeToRefs(makeOrderStore);
const props = defineProps([
  "modelValue",
  "required",
  "label",
  "placeholder",
  "isMultiple",
  "items",
  "disabled",
  "orderOptionValue",
]);

const emit = defineEmits(["update:modelValue"]);

const time = computed({
  get() {
    if (props.modelValue == null) {
      return "";
    }
    return props.modelValue;
  },
  set(value) {
    emit("update:modelValue", value);
  },
});
</script>
<template>
  <div class="d-flex flex-column" width="100%" height="100%">
    <label class="text-h6 font-weight-medium mb-1">{{ props.label }}</label>

    <div class="time-picker-wrap" :class="{ grayTime: disabled }">
      <div class="icon-box">
        <v-icon size="25" color="primary">mdi-clock-outline</v-icon>
      </div>

      <vue-timepicker
        v-model="time"
        format="h:mm A"
        :placeholder="props.placeholder"
        :disabled="disabled"
        class="mt-1"
      >
      </vue-timepicker>
    </div>
  </div>
  <div class="error-msg">
    <p class="msg" v-if="invalidInputs.includes(orderOptionValue.id)">
      requird
    </p>
  </div>
</template>

<style lang="scss">
.time-picker-wrap {
  width: 100%;
  height: 56px;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
  border-radius: 8px;
  background-color: #f6f6f6;
  display: flex;
  align-items: center;
  &.grayTime {
    filter: opacity(40%);
  }
  .icon-box {
    width: 13%;
    text-align: center;
  }

  .vue__time-picker {
    width: 100%;
    input.vue__time-picker-input {
      width: 85%;
      height: 100%;
      padding: 0 0;
      font-size: 1em;
      outline: none;
      border: none;
      color: #6a6a6a;
      background: transparent;
    }
    .controls {
      display: none;
    }

    :focus-visible {
      outline: none;
    }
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
