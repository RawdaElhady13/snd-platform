<template>
    <div>
        <h1 class="mb-5">{{ first }} <span class="text-primary">{{ second }}</span> </h1>

    </div>
</template>

<script setup lang="ts">

const props = defineProps(['first', 'second'])

</script>

<style scoped></style>