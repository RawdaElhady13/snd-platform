<template>
    <div>
        <h2>{{ error.statusCode }}</h2>
        <button @click="handleError">Home</button>
    </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
    error: Object as () => NuxtError
})

const handleError = () => clearError({ redirect: '/' })
</script>

<style lang="scss" scoped></style>