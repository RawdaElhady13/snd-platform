import { defineStore } from "pinia";


export const notification=defineStore('notification',{
    state:()=>({
        notification:[]
    }),
})
