<script setup lang="ts">
import { useLoadingStore } from '@/stores/loading'

const loadingStore = useLoadingStore()
</script>
<template>
  <v-dialog v-model="loadingStore.isLoading" persistent width="auto">
    <v-card>
      <v-card-text class="text-center">
        <div class="mb-2">Please wait</div>
        <v-progress-circular color="primary" indeterminate size="40"></v-progress-circular>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>
<style scoped>
div {
  font-family: 'Kanit';
}
</style>
