<script setup>
import { brand } from '~/core/manager/AssetsManager';
import RoutesManager from '~/core/manager/RoutesManager';


const profileLinks = {
    1: { name: 'My Data', type: 'data' },
    2: { name: ' EDIT', type: 'edit' },
    3: { name: 'Change Password', type: 'change-password' },
}
const LocalePath = useLocalePath();
const selectedType = ref('change-password');
const authStore = useAuthStore();
const { user } = storeToRefs(authStore)
const handleChangeType = (type) => {
    selectedType.value = type;
}
definePageMeta({middleware:'auth'})

</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">

        <v-container>
            <div class="d-flex ga-10 pt-16 text-brand-color-text-default">
                <span @click="handleChangeType(item.type)" :class="{ 'text-primary': item.type == selectedType }"
                    v-for="(item, index) in profileLinks" :key="index"
                    class="cursor-pointer text-body font-weight-medium ">
                    {{ item.name }}
                </span>
                <NuxtLink class="cursor-pointer text-body font-weight-medium text-brand-color-text-default "
                    :to="LocalePath(RoutesManager.orders)">
                    My Orders
                </NuxtLink>
            </div>

            <div class="py-10 d-flex ga-6 align-center font-weight-bold text-h6">
                <v-avatar size="80">
                    <v-img :lazy-src="brand.avatar" :src="user?.avatar_path"></v-img>
                </v-avatar>
                <span>{{ user?.name }}</span>
            </div>

            <AuthUserProfileDetailsCard v-if="selectedType=='data'"/>
            <AuthUserEditProfileCard v-if="selectedType=='edit'"/>
            <AuthUserProfileChangePassword v-if="selectedType=='change-password'"/>
        </v-container>

    </v-sheet>
</template>

<style lang="scss" scoped></style>