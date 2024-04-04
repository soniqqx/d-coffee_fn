<script setup lang="ts">
import { getImageUrl, type Product } from '@/types/Product'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  selectedProduct: [Product]
}>()

const selected = function () {
  console.log('ProductList' + props.product)
  emit('selectedProduct', props.product)
}
</script>

<template>
  <v-sheet width="150px" height="170px" elevation="3" @click="selected" rounded>
    <v-img :src="getImageUrl(product)" height="120" cover rounded></v-img>
    <div style="text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ product.name }}
    </div>
    <div style="text-align: center">{{ product.price }} Baht</div>
  </v-sheet>
</template>
