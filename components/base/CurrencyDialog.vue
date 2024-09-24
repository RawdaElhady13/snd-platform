<template>
    <div>
        <v-dialog max-width="500">
            <template v-slot:activator="{ props: activatorProps }">
                <slot />
            </template>

            <template v-slot:default="{ isActive }">
                <v-card rounded="lg" :title="$t('target_price')">
                    <v-card-text>

                        <v-text-field type="number" v-model="targetPrice" @update:model-value="inputChanged" :rules="[(v) => !!v || 'Required!']"
                            variant="solo-filled" :placeholder="$t('enter_your_target_price')">
                            <template v-slot:prepend-inner>
                                <v-menu>
                                    <template v-slot:activator="{ props, isActive }">
                                        <v-btn size="small" color="transpernt" variant="plain" :ripple="false"
                                            v-bind="props">
                                            {{ selectedCurrency}}
                                            <template v-slot:append>
                                                <v-icon v-if="isActive">mdi-chevron-up</v-icon>
                                                <v-icon v-else>mdi-chevron-down</v-icon>
                                            </template>
                                        </v-btn>
                                    </template>
                                    <v-list>
                                        <v-list-item @click="onCurrencyChange(item)" v-for="(item, i) in currencies" :key="i">
                                            <v-list-item-title>
                                                {{ slug }}
                                            </v-list-item-title>
                                        </v-list-item>
                                    </v-list>
                                </v-menu>
                            </template>
                        </v-text-field>
                        <v-btn @click="onSubmit" text="Send" height="45" block  variant="elevated" rounded="lg"
                            class="text-white mt-3" color="primary" :loading="loading"></v-btn>
                    </v-card-text>
                </v-card>
            </template>
        </v-dialog>
    </div>
</template>

<script setup lang="ts">
import type { currency } from '~/interfaces/shared/shared.interface';

defineProps<{

    targetPrice: number |null
    selectedCurrency: string
    currencies:currency[]
    loading:boolean
    slug:string
}>()
const emits = defineEmits(['selectedCurrencyHandling','submitOrderPrice', 'changePrice'])

const inputChanged = (value: any) => {

    emits('changePrice', value)
}
const onSubmit = (value: any) => {

    emits('submitOrderPrice', value)
}
const onCurrencyChange = (value: currency) => {

    emits('selectedCurrencyHandling', value)
}

</script>

<style scoped></style>