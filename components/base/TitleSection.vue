<template>
    <div>
        <h2 class="mb-10 font-weight-bold text-h3 ">{{ first }} <span class="text-primary">{{ second }}</span> </h2>

    </div>
</template>

<script setup lang="ts">

const props = defineProps(['first', 'second'])

</script>

<style scoped></style>