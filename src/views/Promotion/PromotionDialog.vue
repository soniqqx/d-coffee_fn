<script setup lang="ts">
import { usePromotionStore } from '@/stores/promotion';
import PromotionList from './PromotionList.vue'
import type { Promotion } from '@/types/Promotion';

const promotionStore = usePromotionStore();
function selected(p: Promotion) {
 
}
const formatDate = (dateString: any): string => {
  if (!dateString) return '';

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  };

  const formattedDate = new Date(dateString).toLocaleString('en-US', options);
  return formattedDate;
};

function closeDialog() {
  promotionStore.promotionDialog = false;
}
</script>

<template>
  <v-dialog v-model="promotionStore.promotionDialog" persistent width="690" height="auto">
    <v-card style="background-color: #ffffff; font-family: 'Kanit';">
      <v-sheet min-width="300" max-width="700" height="805">
        <!-- Make sure to pass the correct prop name -->
        <PromotionList :promotions="promotionStore.promotions" @selected-product="selected"></PromotionList>
      </v-sheet>
      <v-card-text>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="white-darken-1" variant="text" @click="closeDialog()" style="background-color: #c9c9cc">
          Close
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
