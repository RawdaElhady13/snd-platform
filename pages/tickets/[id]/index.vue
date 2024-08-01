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
const messageInput = ref(null)
const messageData = ref<string | null>(null)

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

            messages.value = [...messages.value.reverse()]
        })
    })
}

const send = async () => {
    //@ts-ignore
    // await messageInput.value.validate()

    const fd = new FormData();
    if(!messageData.value)return

    console.log('valid')
    

    fd.append('message', messageData.value.toString())
    fd.append('ticket_id', route.params.id.toString())
    useAppFetch<ResponseWithValue<TicketMessage>>().eventAddMessage(fd).then((response) => {
        // notifyAlert('success', response.meta.message)

        messageData.value = null;
        fetchTicketItem()
    }).catch((error) => {
        SET_ERROR(error)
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
const validationRules = {
    required: (v: any) => !!v || 'required'
}
</script>
<template>
    <v-sheet width="100%" class="py-16">
        <v-container>
            <v-card variant="outlined" class="ticket-datails-card" rounded="lg" height="90vh">
                <div
                    class="card-title font-weight-bold text-center text-h4 text-md-h5 d-flex align-center justify-center">
                    {{ ticketItem?.title }}
                </div>
                <v-divider></v-divider>
                <div class="wrap d-flex">
                    <div class="ticket-wrap pa-10 d-flex flex-column ga-7">
                        <p class="font-weight-medium bg-grey-lighten-3 pa-3 rounded-lg text-center">{{ ticketItem?.id }}
                        </p>
                        <p class="font-weight-medium bg-grey-lighten-3 pa-3 rounded text-center">{{ ticketItem?.type }}
                        </p>
                        <p class="font-weight-medium bg-grey-lighten-3 pa-3 rounded text-center">{{ ticketItem?.status
                            }}
                        </p>
                        <p class="font-weight-medium bg-grey-lighten-3 pa-3 rounded text-center ">{{ ticketItem?.body }}
                        </p>
                    </div>
                    <v-divider vertical></v-divider>

                    <div class="messeges-wrap">
                        <div class="msgs pa-6 ">
                            <template v-for="(item, index) in messages">
                                <div v-if="item.type === 'admin'" class="w-100  d-flex ga-3 mb-5">
                                    <v-avatar>
                                        <v-img :lazy-src="brand.avatar" :src="brand.avatar"></v-img>
                                    </v-avatar>
                                    <div>
                                        <p class="text-msg bg-grey-lighten-2  text-brand-color-text-default font-weight-medium rounded-lg px-3 d-flex align-center mb-3"
                                            v-for="mesg in item.messages">{{ mesg.message }}</p>
                                    </div>
                                </div>
                                <div class="d-flex ga-3 flex-row-reverse mb-5" v-else>
                                    <v-avatar>
                                        <v-img :lazy-src="brand.avatar"
                                            :src="authStore.user?.avatar_path || ''"></v-img>
                                    </v-avatar>
                                    <div>
                                        <p class="text-msg bg-primary text-white font-weight-medium rounded-lg px-3 d-flex  align-center mb-3"
                                            v-for="mesg in item.messages">{{ mesg.message }}</p>
                                    </div>
                                </div>
                            </template>

                        </div>
                        <v-divider></v-divider>
                        <div class="text-input d-flex align-end justify-center px-5">
                            <v-text-field ref="messageInput" v-model="messageData"
                                variant="outlined" color="primary" placeholder="type a message" height="">
                                <template v-slot:append-inner>
                                    <v-icon @click="send" class="pa-5" color="primary">mdi mdi-send </v-icon>
                                </template>
                            </v-text-field>

                        </div>
                    </div>
                </div>
            </v-card>




            <!-- <v-select  placeholder="تفاصيل الشكوي" color="grey-lighten-5" variant="outlined" menu-icon="" >
           <template v-slot:append-inner>
            <v-icon color="primray"  size="30">mdi-chevron-down</v-icon>
           </template>
            </v-select> -->


        </v-container>
    </v-sheet>
</template>


<style scoped lang="scss">
.ticket-datails-card {
    border: 1px solid #00000010;
}

.card-title {
    height: 70px;
}

.wrap {
    height: calc(100% - 71px);

    .ticket-wrap {
        width: 375px;
        height: 100%;
        overflow: auto;
    }

    .messeges-wrap {
        width: calc(100% - 375px);
        height: 100%;
        display: flex;
        flex-direction: column;

        .msgs {
            height: calc(100% - 100px);
            overflow-y:auto;
            display: flex;
            flex-direction: column-reverse;

        }

        .msgs::-webkit-scrollbar {
            width: 10px;
        }

        .msgs::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;

           
        }

        .msgs::-webkit-scrollbar-thumb {
            background: #FFB200;
            border-radius: 10px;
            

        }

        .text-input {
            height: 100px;
            // margin-top: -30px;


        }
    }
}


.text-msg {
    height: 40px;
    &:last-child{
        margin-top: 0;
    }
   

}
</style>