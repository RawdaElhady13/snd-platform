<script setup>
import cardimg from '~/assets/img/cardimg.png'


</script>


<template>
    <v-card class="mx-auto text-center" max-width="250">
        <v-img :src="cardimg" width="100%" height="115px"></v-img>
        <!-- <div class="bg-green-accent-1 text-green-darken-4 font-weight-bold text-center mx-auto  rounded-xl my-5" style="width: 100px; ">
            Approved
        </div> -->
        <v-chip color="D2FFD7" >
            Approved
        </v-chip>
        <v-card-title class="font-weight-bold">
            رقم الطلب
        </v-card-title>

        <v-card-subtitle class="text-primary text-h6 font-weight-meduim">
            SND1568997
        </v-card-subtitle>

        <div class="d-flex align-center justify-center ga-2 py-4">
            <v-icon icon="mdi-clock-outline" color="primary"></v-icon>
            <span class="text-h6"> 06-06-2024</span>
        </div>


    </v-card>
</template>



<style lang="scss" scoped></style>