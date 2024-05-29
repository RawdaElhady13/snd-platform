<script setup>
/*##########[ IMPORTS ]##########*/
import RoutesManager from '~/core/manager/RoutesManager';

/*##########[ DEFINES ]##########*/
const props = defineProps(["modelValue"]);
const emit = defineEmits(["update:modelValue"]);
const localePath = useLocalePath();
const authStore = useAuthStore()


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
    <v-app-bar scroll-behavior="elevate fade-image inverted" class=" ps-3" elevation="0" color="primary">

        <!--====== start brand logo ======-->
        <NuxtLink :to="localePath(RoutesManager.home)">
        
        </NuxtLink>
        <!--====== end brand logo ======-->



        <v-spacer></v-spacer>


        <!--====== start nav menu ======-->
        <!-- <BaseNavMenu class="d-none d-md-flex align-center ga-7 me-16"></BaseNavMenu> -->
        <!--====== end nav menu ======-->



        <template v-slot:append>


            <BaseColorModeToggle />
            <ClientOnly>
                <!-- <AuthUserDropdown v-if="authStore.isLoggedIn"></AuthUserDropdown>

                <BaseBtnLinkOutlined v-else locale :to="RoutesManager.login" :with-arrow="false" shrink class="mx-5">
                    {{ $t(`auth.sign_in`) }}
                </BaseBtnLinkOutlined> -->
            </ClientOnly>



            <v-btn @click="navDrawer = !navDrawer" rounded="circlur" class="d-md-none" icon="mdi-menu"></v-btn>
        </template>
    </v-app-bar>
</template>



<style lang="scss" scoped></style>