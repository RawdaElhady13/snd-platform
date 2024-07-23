<template>
    <v-sheet color="transparent" width="100%" min-height="100vh" class="py-16">
        <v-container>
            <h4 class="text-primary mb-16">الدعم الفني</h4>
            <div v-if="!tickets">
                
            </div>
            <v-row>
                <v-col cols="12" md="3" sm="6">

                    <v-card elevation="0" @click="goTo(RoutesManager.addTicket)" height="130" rounded="lg" color="primary"
                        class="d-flex flex-column align-center justify-center">
                        <v-icon size="35" color="white">mdi-file-plus</v-icon>
                        <p class="text-surface">اضافه شكوي جديده</p>
                    </v-card>
                </v-col>
                <v-col cols="12" md="3" sm="6" v-for="item in tickets">
                    <v-card  rounded="lg" variant="outlined" color="primary" height="130">
                        <div class="font-weight-medium text-brand-color-text-default text-start pa-2 ">
                            <p class="">رقم التذكره:  {{item.id}}</p>
                            <p class="font-weight-bold">....</p>
                            <p>....</p>
                            <p class="text-green text-end my-4 ">حاله الشكوي {{ item.status }}</p>

                        </div>

                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import RoutesManager from '~/core/manager/RoutesManager';
import type { ResponseData } from '~/interfaces/response/response.interface';
import type { Ticket } from '~/interfaces/tickets/tickets.interface';
const tickets=ref<Ticket[]>([])

const fetchTickets=()=>{
    useAppFetch<ResponseData<Ticket>>().eventGetUserTickets().then((response)=>{
        tickets.value=response.data
    })
}

onMounted(()=>{
    fetchTickets()
})






</script>

<style scoped></style>