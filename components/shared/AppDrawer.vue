<script setup>
/*##########[ IMPORTS ]##########*/


/*##########[ DEFINES ]##########*/
const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);


/*##########[ COMPUTED ]##########*/
const navDrawer = computed({
    get() {
        return props.modelValue;
    },
    set(value) {
        emit("update:modelValue", value);
    },
});


</script>

<template>
    <v-navigation-drawer temporary v-model="navDrawer" location="end">
        <v-sheet height="90px" class="d-flex align-center">
            <v-btn @click="navDrawer = !navDrawer" rounded="circlur" icon="mdi-close"></v-btn>
        </v-sheet>
        <v-sheet width="300px" height="calc(100% - 100px)"
            class="d-flex flex-column align-center justify-center ga-7 pb-10">
            <BaseNavMenu class="d-flex flex-column align-center justify-center ga-7"></BaseNavMenu>
        </v-sheet>
    </v-navigation-drawer>
</template>


<style lang="scss" scoped></style>