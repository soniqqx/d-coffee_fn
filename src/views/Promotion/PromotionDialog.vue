<script setup lang="ts">
import { usePromotionStore } from '@/stores/promotion';
import PromotionList from './PromotionList.vue'
import type { Promotion } from '@/types/Promotion';
import { useReceiptStore } from '@/stores/receipt';

const promotionStore = usePromotionStore();
const receiptStore = useReceiptStore();

async function selected(promotion: Promotion) {
  console.log(promotion)
  if (promotion.id) {
    await promotionStore.getPromotion(promotion.id);
  }
  await receiptStore.addPromotion(promotionStore.editedPromotion)
}
function selectod() {
  promotionStore.promotionDialog = false
}

function closeDialog() {
  promotionStore.promotionDialog = false;
}
</script>

<template>
  <v-dialog v-model="promotionStore.promotionDialog" persistent width="600" height="600">

    <v-card style="background-color: #ffffff; font-family: 'Kanit';">
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="white-darken-1" variant="text" @click="closeDialog()" style="background-color: #c9c9cc">
          Close
        </v-btn>
      </v-card-actions>
      <v-card> <v-sheet min-width="300" max-width="600" height="600">
          <!-- Make sure to pass the correct prop name -->
          <div @click="selectod()">
            <PromotionList :promotions="promotionStore.promotions" @selectedPromotions="selected"></PromotionList>
          </div>
        </v-sheet></v-card>
    </v-card>
  </v-dialog>
</template>
