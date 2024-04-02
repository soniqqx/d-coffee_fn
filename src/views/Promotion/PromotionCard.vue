<script setup lang="ts">
import { getImageUrl, type Promotion } from '@/types/Promotion'
// const promotionStore = usePromotionStore();
const props = defineProps<{
  promotion: Promotion
}>()

const emit = defineEmits<{
  selectedPromotions: [Promotion]
}>()

const selected = function () {
  console.log('ProductList' + props.promotion)
  emit('selectedPromotions', props.promotion)
}
</script>

<template>
  <v-sheet width="150px" height="170px" elevation="3" @click="selected">
    <v-img :src="getImageUrl(promotion)" height="120" cover></v-img>
    <div></div>
    <div style="text-align: center">{{ promotion.name }}</div>
    <!-- <div style="text-align: center">{{ promotion.condition }} Baht</div> -->
  </v-sheet>
</template>
