<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useReportStockStore } from '@/stores/reportstock'
const itemsPerPage = ref<any>(8)
const page = ref(1)
const tab = ref('')
const reportStore = useReportStockStore()
const headers = [
  {
    title: 'Month',
    key: 'month',
    value: 'month'
  },
  {
    title: 'Name Stock',
    key: 'name',
    value: 'name'
  },
  {
    title: 'count_per_month ',
    key: 'count_per_month',
    value: 'count_per_month'
  }
]
onMounted(() => {
  reportStore.CheeckStockPerMonth()
})
</script>

<template>
  <v-tabs v-model="tab" align-tabs="center" color="deep-purple-accent-4">
    <div>
      <v-tab style="color: black" :to="{ name: 'stock' }">Stock</v-tab>
      <v-tab style="color: black" :to="{ name: 'check-stock' }">Check Stock</v-tab>
      <v-tab style="color: black" :to="{ name: 'order-stock' }">Order Stock</v-tab>
      <v-tab style="color: black" :to="{ name: 'graph-stock' }">Graph</v-tab>
      <v-tab style="color: black" :to="{ name: 'report-stock' }">Report</v-tab>
    </div>
  </v-tabs>
  <h1 style="text-align: left" class="ml-5">ReportCheckStock</h1>
  <v-data-table
    v-model:page="page"
    :headers="headers"
    :items="reportStore.checkStocksData"
    :items-per-page="itemsPerPage"
  ></v-data-table>
</template>
