<template>
    <v-sheet width="100%" min-height="100vh" class="py-16">
        <v-container>
            <v-card>
                <div>
                    title
                </div>
                <div class="wrap">
                    <div width="" height="" color="white" rounded="lg" class="pa-10">
    
                        <div class="d-flex justify-space-between align-center ">
                            <v-icon size="40" color="primary">mdi-close-box</v-icon>
                            <p class="font-weight-bold">رقم الشكوي:{{ ticketItem?.id }}</p>
                            <p class="font-weight-bold">نوع الشكوي :{{ ticketItem?.type }}</p>
                            <p class="font-weight-bold">حاله الشكوي:{{ ticketItem?.status }}</p>
                        </div>
                        <v-divider></v-divider>
                    </div>
    
                    <div>
                        <div class="messages">
                            <template v-for="(item, index) in messages">
                                <div v-if="item.type === 'admin'" class="w-100  d-flex ga-3 mb-5">
                                    <v-avatar>
                                        <v-img :lazy-src="brand.avatar" :src="brand.avatar"></v-img>
                                    </v-avatar>
                                    <div>
                                        <p class="text-msg bg-grey-lighten-2 text-brand-color-text-default font-weight-medium rounded-lg px-3 d-flex align-center mb-3"
                                            v-for="mesg in item.messages">{{ mesg.message }}</p>
                                    </div>
                                </div>
                                <div class="d-flex ga-3 flex-row-reverse mb-5" v-else>
                                    <v-avatar>
                                        <v-img :lazy-src="brand.avatar" :src="authStore.user?.avatar_path || ''"></v-img>
                                    </v-avatar>
                                    <div>
                                        <p class="text-msg bg-primary text-white font-weight-medium rounded-lg px-3 d-flex  align-center mb-3"
                                            v-for="mesg in item.messages">{{ mesg.message }}</p>
                                    </div>
                                </div>
                            </template>
                        </div>
    
                        <div class="text-input">
    
                        </div>
                    </div>
                </div>
            </v-card>
        </v-container>
    </v-sheet>
</template>

<script setup lang="ts">
import type { ResponseWithValue } from '~/interfaces/response/response.interface';
import type { TicketMessage, Ticket } from '~/interfaces/tickets/tickets.interface';

import { brand } from '~/core/manager/AssetsManager';

const authStore = useAuthStore();

interface CustomMessages {
    type: string;
    messages: TicketMessage[]
}
const route = useRoute();
const ticketItem = ref<Ticket | null>()
const messages = ref<CustomMessages[]>([])
let intervalId: NodeJS.Timeout;

const fetchTicketItem = () => {
    useAppFetch<ResponseWithValue<Ticket>>().eventGetUserTicketItem(route.params.id.toString()).then((response) => {
        ticketItem.value = response.data

        let ar: TicketMessage[] = []
        let type = '';
        let currentIndex = -1;

        ticketItem.value.messages.forEach((item, index) => {

            if (item.owner === 'admin') {
                if (type != 'admin') {
                    currentIndex++
                    ar = [];
                }
                type = 'admin'
            } else {
                if (type != 'user') {
                    currentIndex++
                    ar = [];
                }
                type = 'user'
            }
            ar.push(item)

            messages.value[currentIndex] = {
                type: type,
                messages: [...ar],
            }
        })
    })
}

onMounted(() => {
    fetchTicketItem()

    intervalId = setInterval(() => {
        fetchTicketItem();
    }, 30000)
})
onUnmounted(() => {
    clearInterval(intervalId)
})
</script>

<style scoped>
.text-msg {
    height: 40px;
}
</style>