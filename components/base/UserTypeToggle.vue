<template>
    <div class="type-switcher">
        <span :class="userType" class="filled-bg elevation-5"></span>
        <button @click="switchHandler('provider')" :class="{ active: userType === 'provider' }">{{ $t('providerr') }}</button>
        <button @click="switchHandler('user')" :class="{ active: userType === 'user' }">{{ $t('userr') }}</button>
    </div>
</template>

<script setup lang="ts">
import type { UserType } from '~/interfaces/auth/auth.interface';



const authStore = useAuthStore();
const { CHANGE_USER_TYPE } = useAuthStore()
const { userType } = storeToRefs(authStore)
const route = useRoute();
const router = useRouter();


const switchHandler = (type: UserType) => {
    CHANGE_USER_TYPE(type)
    showAskForNotificationPermissionAfterCheck();

    // if (type === 'user') {

    //     router.replace(route.fullPath.replace('provider', type))
    // } else {

    //     router.replace(route.fullPath.replace('user', type))
    // }


}
</script>

<style scoped lang="scss">
.type-switcher {
    width: 250px;
    height: 40px;
    background-color: rgb(var(--v-theme-secondary));
    border-radius: 2em;
    // overflow: hidden;
    margin: 0 auto 2rem;
    position: relative;


    @include media-breakpoint-up(sm) {
        width: 300px;
        height: 50px;
    }

    button {
        width: 50%;
        height: 100%;
        border: none;
        outline: none;
        position: relative;
        font-weight: bold;

        &.active {
            color: white;
        }
    }

    .filled-bg {
        width: 50%;
        height: 100%;
        border-radius: 2em;
        background-color: rgb(var(--v-theme-primary));
        position: absolute;
        left: 0;
        top: 0;
        transition: all 300ms ease-in-out;


        &.provider {
            transform: translateX(100%);
        }

    }
}

.v-locale--is-ltr {
    .type-switcher {
    
        .filled-bg {
            right: 0;
            left: unset;

            &.provider {
                transform: translateX(-100%);
            }

        }
    }
}
</style>