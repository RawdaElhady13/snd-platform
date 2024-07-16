<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="pt-15">
        <v-container>
            <v-card color="blue-grey-lighten-5" class="pa-10 py-16 mt-10" rounded="xl" elevation="0">
                <h4 class="text-primary text-h6 font-weight-bold mb-8 ">About</h4>


                <v-row>
                    <v-col cols="12" md="2">

                        <div class="d-flex ga-3">
                            <v-icon color="primary" icon="mdi-email"></v-icon>
                            <span class="font-weight-bold">Email:</span>
                        </div>

                    </v-col>
                    <v-col cols="12" md="10">
                        <div class="">
                            <span class="text-dark-grey">{{ user?.email }}</span>
                        </div>
                    </v-col>
                    <v-col cols="12" md="2">

                        <div class="d-flex ga-3 ">
                            <v-icon color="primary" icon="mdi-phone"></v-icon>
                            <span class="font-weight-bold">Phone:</span>
                        </div>

                    </v-col>
                    <v-col cols="12" md="10">
                        <div class="">
                            <span class="text-dark-grey">{{ user?.phone_number }}</span>
                        </div>
                    </v-col>
                    <v-col cols="12" md="2">

                        <div class="d-flex ga-3 ">
                            <v-icon color="primary" icon="mdi-web"></v-icon>
                            <span class="font-weight-bold">Country:</span>
                        </div>

                    </v-col>
                    <v-col cols="12" md="10">
                        <div class="">
                            <span class="text-dark-grey">{{ user?.country_code }}</span>
                        </div>
                    </v-col>
                    <v-col cols="12" md="2">

                        <div class="d-flex ga-3 ">
                            <v-icon color="primary" icon="mdi-city-variant-outline"></v-icon>
                            <span class="font-weight-bold">City:</span>
                        </div>

                    </v-col>
                    <v-col cols="12" md="10">
                        <div class="">
                            <span class="text-dark-grey">{{ user?.city.name }}</span>
                        </div>
                    </v-col>
                </v-row>
            </v-card>
        </v-container>
    </v-sheet>

</template>

<script setup lang="ts">
const authStore=useAuthStore();
const {user}=storeToRefs(authStore)

</script>

<style scoped></style>