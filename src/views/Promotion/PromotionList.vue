<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { type Promotion } from '@/types/Promotion'
import PromotionCard from './PromotionCard.vue'


const props = defineProps<{
  promotions: Promotion[]
}>()

const emit = defineEmits<{
  selectedPromotions: [Promotion]
}>()

const selected = async function (promotion: Promotion) {
  console.log('ProductList: ' + promotion.id)
  emit('selectedPromotions', promotion)
}
</script>

<template>
  <div style="height: 600px; overflow-y: auto">
    <v-container>
      <v-row>
        <v-col cols="12" md="4" v-for="item of props.promotions" :key="item.id">
          <PromotionCard :promotion="item" @selectedPromotions="selected"></PromotionCard>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
