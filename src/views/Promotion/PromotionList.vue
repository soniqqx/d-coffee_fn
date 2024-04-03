<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { type Promotion } from '@/types/Promotion'
import PromotionCard from './PromotionCard.vue'
import { usePromotionStore } from '@/stores/promotion';

const promotionStore = usePromotionStore();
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
          <PromotionCard :class="promotionStore.checkstate() === true ? 'disebleCard' : 'enableCard'" :promotion="item"
            @selectedPromotions="selected"></PromotionCard>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<style scoped>
.disebleCard {
  background-color: red;
}

.enableCard {
  background-color: blue;
}
</style>