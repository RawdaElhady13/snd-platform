<script setup>


/*##########[ DEFINES ]##########*/


</script>


<template>

    <v-app>
        
        <NuxtPwaManifest />

        
        <v-layout>

            <!--##########[ APP ]##########-->
            <v-main>

                <slot />

            </v-main>
            
        </v-layout>
    </v-app>
</template>



<style lang="scss" scoped>

.v-main {
    width: 100%;
    min-height: 100vh;
    background: url('@/assets/img/bg/bg-1.png') no-repeat center fixed;
    background-size: cover;
    display: flex;
    align-items: center;
}

</style>