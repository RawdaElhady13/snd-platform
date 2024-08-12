<script setup lang="ts">
import { brand } from '~/core/manager/AssetsManager';
import RoutesManager from '~/core/manager/RoutesManager';


const profileLinks = {
    1: { name: 'My Data', type: 'data' },
    2: { name: ' Edit', type: 'edit' },
    3: { name: 'Change Password', type: 'change-password' },
}

const LocalePath = useLocalePath();
const selectedType = ref('data');
const authStore = useAuthStore();
const { user } = storeToRefs(authStore)
const imageUrl = ref('')
const file = ref<File | null>(null)
const route = useRoute();



const handleChangeType = (type) => {
    selectedType.value = type;
}



const handleFileUpload = async (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (!!!target.files?.length) return

    file.value = target.files[0];

    imageUrl.value = await fileToBase64Image(file.value)


}




definePageMeta({ middleware: 'auth' })
onMounted(() => {

    selectedType.value = route.query.section ? route.query.section.toString() : 'data'
})

</script>

<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">

        <v-container>
            <div class="d-flex ga-5 ga-sm-7 ga-md-10 pt-16 text-brand-color-text-default overflow-auto pb-2">
                <span @click="handleChangeType(item.type)" :class="{ 'text-primary': item.type == selectedType }"
                    v-for="(item, index) in profileLinks" :key="index"
                    class="cursor-pointer font-weight-bold profile-tab-item   ">
                    {{ item.name }}
                </span>

                <NuxtLink class="cursor-pointer  profile-tab-item font-weight-bold text-brand-color-text-default "
                    :to="LocalePath(RoutesManager.orders)">
                    My Orders
                </NuxtLink>

                <span @click="handleChangeType('account-verification')"
                    class="cursor-pointer font-weight-bold profile-tab-item "
                    :class="{ 'text-primary': selectedType == 'account-verification' }">Account Verification</span>
                <NuxtLink class="cursor-pointer  profile-tab-item font-weight-bold text-brand-color-text-default "
                    :to="LocalePath(RoutesManager.addcity)">
                    Add Address

                </NuxtLink>

            </div>

            <div v-if="selectedType != 'edit'" class="py-10 d-flex ga-6 align-center font-weight-medium text-h6">
                <div class="user-profile">
                    <v-avatar class=" d-flex align-end" size="80">

                        <v-img :lazy-src="brand.avatar" :src="imageUrl">
                        </v-img>
                    </v-avatar>
                </div>
                <span>{{ user?.name }}</span>
            </div>

            <AuthUserProfileDetailsCard v-if="selectedType == 'data'" />
            <AuthUserEditProfileCard v-if="selectedType == 'edit'" />
            <AuthUserProfileChangePassword v-if="selectedType == 'change-password'" />
            <AuthUserVerificationAccount v-if="selectedType == 'account-verification'" />

        </v-container>

    </v-sheet>
</template>

<style lang="scss" scoped>
.profile-tab-item {
    font-size: 14px;
    text-wrap: nowrap;


    @include media-breakpoint-up(sm) {
        font-size: 16px;
    }

    @include media-breakpoint-up(md) {
        font-size: 18px;
    }

    @include media-breakpoint-up(lg) {
        font-size: 18px;
    }

    @include media-breakpoint-up(xl) {
        font-size: 18px;
    }
}
</style>