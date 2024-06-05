<script setup>
import {heros} from "~/core/manager/AssetsManager";

const serviceCard=ref({
    1:{

        photo:heros.hero_7,
        title:'قياده',
        listItem:
        ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
        "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
        'Path to Success: Set on a path to academic and professional success with our support.']
        
    },
    2:{
        photo:heros.hero_8,
        title:'تكنولوجيا',
        listItem:
        ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
        "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
        'Path to Success: Set on a path to academic and professional success with our support.']
    },
    3:{
        photo:heros.hero_9,
        title:'حلول',
        listItem:
        ['Personalized Guidance: Our advisors assist you in finding the perfect program aligned with your aspirations.',
        "Diverse Fields: Whether you're passionate about business, science, arts, engineering, or any other field, we're here to help.",
        'Path to Success: Set on a path to academic and professional success with our support.']
    },
})
</script>


<template>
    <v-sheet class="services py-16">
  <v-card v-for="(item, index) in serviceCard" :key="index"
    class="mx-auto"
    max-width="344"
  >
    <v-img
      height="200px"
      :src="item.photo"
      cover
    ></v-img>

    <v-card-title>
      {{ item.title }}
    </v-card-title>

        <v-card-text>
         <v-list>
            <v-list-item>
                {{ item.listItem[0] }}
            </v-list-item>
            <v-list-item>
                {{ item.listItem[1] }}
            </v-list-item>
            <v-list-item>
                {{ item.listItem[2] }}
            </v-list-item>
         </v-list>
        </v-card-text>
  </v-card>
</v-sheet>
</template>


<style scoped lang=scss></style>