<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useReportStockStore } from '@/stores/reportstock'
import type { VForm } from 'vuetify/components'

const itemsPerPage = ref<any>(8)
const page = ref(1)
const tab = ref('')
const SelectDatedialog = ref(false)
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
const headersStatus = [
  {
    title: 'ID',
    key: 'id',
    value: 'id'
  },
  {
    title: 'CheckStockDate',
    key: 'checkStockDate',
    value: 'checkStockDate'
  },
  {
    title: 'Name',
    key: 'name',
    value: 'name'
  },
  {
    title: 'Remain',
    key: 'remain',
    value: 'remain'
  },
  {
    title: 'Status',
    key: 'status',
    value: 'status'
  }
]
async function save() {
  const { valid } = await refForm.value!.validate()
  if (!valid) return
  if (OrderReceiptStore.stockReceiptItems.length === 0) return

  OrderReceiptStore.saveStockReceipt()
  closeDialog()
}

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

  <v-btn style="background-color: saddlebrown; width: 150px; height: 45px" class="mr-4">
    Select Date
    <v-dialog v-model="SelectDatedialog" activator="parent" width="auto" persistent>
      <v-sheet width="400" height="400" class="mx-auto">
        <v-card-title style="text-align: center" class="mt-5">Date</v-card-title>
        <v-form
          fast-fail
          @submit.prevent
          ref="refForm"
          style="margin-left: 10px; margin-right: 10px"
        >
          <v-text-field
            v-model="expensesStore.editedExpense.createDate"
            :readonly="loading"
            :rules="[(v) => !!v || 'required']"
            class="mb-2"
            label="Open Date"
            variant="outlined"
            type="date"
          ></v-text-field>
          <v-btn
            style="width: 150px; height: 50px"
            variant="flat"
            @click="SelectDatedialog = false"
            class="ms-5"
            color="red"
            >Cancel</v-btn
          >
          <v-btn
            style="width: 150px; height: 50px"
            variant="flat"
            @click="save"
            class="ms-10"
            color="success"
            >Save</v-btn
          >
        </v-form>
      </v-sheet>
    </v-dialog>
  </v-btn>
  <v-data-table
    v-model:page="page"
    :headers="headersStatus"
    :items="reportStore.checkStocksData"
    :items-per-page="itemsPerPage"
  ></v-data-table>
</template>
