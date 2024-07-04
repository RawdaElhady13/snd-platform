<script setup lang="ts">
const props =defineProps(['modelValue', 'items', 'label', 'placeholder'])
const emit=defineEmits(['update:modelValue'])



 const selectedValue = computed({
    get(){
        return props.modelValue
    }
    ,
    set(value)
    {
        emit('update:modelValue', value)
    }
 })
</script>



<template>
<label for="upload-photo" class="text-h6 font-weight-medium">{{label}}</label>
<v-select
      variant="solo-filled"
      :items="items"
      :placeholder="placeholder"
      item-title="name"
      item-value="id"
        menu-icon="mdi-chevron-down"
        v-model=selectedValue
    >
    </v-select>
</template>


<style lang="scss">

</style>