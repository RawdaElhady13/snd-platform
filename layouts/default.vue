<script setup>


/*##########[ DEFINES ]##########*/
const navDrawer = ref(false);


</script>



<template>

    <v-app>

        <!--##########[ APP PAGE LOADING ]##########-->
        <!-- <SharedAppLoadingPage></SharedAppLoadingPage> -->

        <SharedTestModel />

        <Notifications position="bottom right"></Notifications>
        <!--##########[ APP NAV DRAWER ]##########-->
        <SharedAppNavDrawer v-model="navDrawer"></SharedAppNavDrawer>

        <!--##########[ APP NAV BAR ]##########-->
        <SharedAppNavbar v-model="navDrawer" />
        <v-layout>

            <!--##########[ APP ]##########-->
            <v-main>

                <slot />

            </v-main>

            <!--##########[ APP FOOTER ]##########-->
            <SharedAppFooter></SharedAppFooter>
        </v-layout>
        <!-- <NuxtLoadingIndicator :color="'#ffffff'" :height="10"/> -->
    </v-app>
</template>



<style lang="scss" scoped></style>