<script setup lang="ts">
import type { OrderOptionValue } from '~/interfaces/user/orders/orderOptions.interface';




const props = defineProps(["label", "placeholder", "modelValue", 'required', 'isMultiple', 'items', 'disabled', 'orderOptionValue']);
const emit = defineEmits(["update:modelValue"]);
const selectedItem = ref<OrderOptionValue | null>(null)
const textInput = ref(null);
const isDataSet = ref(false)
const { t } = useI18n();
const requiredRule = () => {

    if (!props.required) return [];


    return [(v: any) => !!v || t('required'), (v: any) => v >= 1 || 'must be at least 1']

}
const sendDataToParent = () => {
    const obj = {
        id: selectedItem.value?.id,
        quantity: selectedItem.value?.has_number ? textInput.value : null
    }
    emit("update:modelValue", obj)

}
const onInputChanged = (value: any) => {
    textInput.value = value;
    sendDataToParent();
}
const onRadioChanged = (value: any) => {
    selectedItem.value = value;
    sendDataToParent();
}
watch(props, (newValue) => {
    if (newValue.modelValue && !isDataSet.value) {
        isDataSet.value = true;
        textInput.value = newValue.modelValue.quantity
        setSelectedItemWithId(props.modelValue.id)
       
    }
}, { deep: true })
const setSelectedItemWithId = (id: number) => {


    selectedItem.value = props.items.find(item => item.id == id);
}

onMounted(() => {
    if (props.modelValue && !isDataSet.value) {
        isDataSet.value = true;
        textInput.value = props.modelValue.quantity
        setSelectedItemWithId(props.modelValue.id)
    } else {

        if (props.items.length) {
            selectedItem.value = props.items[0]
        }
        // sendDataToParent()

    }
})
</script>

<template>
    <label class="text-h6 font-weight-medium">{{ props.label }} <v-icon color="error" size="10"
            v-if="required">mdi-asterisk</v-icon></label>
    <template v-if="selectedItem && selectedItem.has_number">
        <v-text-field @update:model-value="onInputChanged" v-model="textInput" class="mt-1" variant="solo-filled"
            type="number" :placeholder="props.placeholder" :rules="requiredRule()" :readonly="disabled">
        </v-text-field>
    </template>
    <v-radio-group :disabled="props.disabled" @update:model-value="onRadioChanged" v-model="selectedItem"
        color="primary" inline>
        <template v-for="item in items">
            <v-radio :label="item.name" :value="item"></v-radio>
        </template>
    </v-radio-group>
</template>

<style lang="scss"></style>
