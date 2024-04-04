<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { Bar, Chart } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import axios from 'axios'
import { useStockReceiptStore } from '@/stores/stockreceipt'
import type { ExpenseReportPermonth } from '@/types/ReportStockGraph'


ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
const results = ref<ExpenseReportPermonth[]>([])
const tab = ref('')
const showStockExpenseReportPermonthDailog = ref(false)
const loading = ref(false)
const StockReceiptStore = useStockReceiptStore()

const chartData1 = ref({
  labels: [''],
  datasets: [
    {
      label: 'ราคาสั่งซื้อวัตถุดิบรายเดือน',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})

const chartData2 = ref({
  labels: [],
  datasets: [
    {
      label: 'Sales Report per Month by Year',
      backgroundColor: '#f87979',
      data: []
    }
  ]
})

const chartData3 = ref({
  labels: [],
  datasets: [
    {
      label: 'Sales Report per Year',
      backgroundColor: '#f87979',
      data: []
    }
  ]
})

async function getReportPerDayByMonthYear() {
    showStockExpenseReportPermonthDailog.value = false
  await StockReceiptStore.showStockExpenseReportPermonth(StockReceiptStore.editedStockReceipt) // Ensure this function call is awaited
  results.value = StockReceiptStore.stockReceiptsGraph.map((it: ExpenseReportPermonth) => {
    return {
      MONTH: it.MONTH,
      total: it.total,
      name: it.name
    }
  })

  chartData1.value = {
    labels: results.value.map((it: any) => {
      return it.name
    }),
    datasets: [
      {
        label: 'Sales Report per Day',
        backgroundColor: '#f87979',
        data: results.value.map((it: any) => {
          return it.total
        })
      }
    ]
  }
}

const chartOptions = reactive({
  responsive: false,
  maintainAspectRatio: true
})

onMounted(async () => {
  await getReportPerDayByMonthYear() 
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
  <h1 style="text-align: left" class="ml-5"><v-icon icon="mdi-finance"></v-icon>Graph</h1>

  <h1 style="text-align: center">ราคาการสั่งซื้อวัตถุดิบ</h1>
  <v-row>
    <v-col cols="1">
      <v-btn style="background-color: sienna; width: 170px; height: 45px" class="mr-4">
        DATE
        <v-dialog
          v-model="showStockExpenseReportPermonthDailog"
          activator="parent"
          width="auto"
          persistent
        >
          <v-sheet width="400" height="250" class="mx-auto">
            <v-card-title style="text-align: center" class="mt-5">Date</v-card-title>
            <v-form
              fast-fail
              @submit.prevent
              ref="refForm"
              style="margin-left: 10px; margin-right: 10px"
            >
              <v-text-field
                v-model="StockReceiptStore.editedStockReceipt.receiptDate"
                :readonly="loading"
                :rules="[(v) => !!v || 'required']"
                class="mb-2"
                label="Open Date"
                variant="outlined"
                type="month"
              ></v-text-field>
              <v-btn
                style="width: 150px; height: 50px"
                variant="flat"
                @click="showStockExpenseReportPermonthDailog = false"
                class="ms-5"
                color="red"
                >Cancel</v-btn
              >
              <v-btn
                style="width: 150px; height: 50px"
                variant="flat"
                @click="getReportPerDayByMonthYear()"
                class="ms-10"
                color="success"
                >Save</v-btn
              >
            </v-form>
          </v-sheet>
        </v-dialog>
      </v-btn>
    </v-col>
    <v-col cols="9"></v-col>
    <v-col>
      <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="1600" height="300" />
    </v-col>
  </v-row>
</template>

<style scoped>
.v-btn {
  width: 235px;
  height: 90px;
  color: white;
  font-family: Verdana, sans-serif;
}
div {
  font-family: 'Kanit';
}
.left-half {
  height: 100%;
  background-color: #f0f0f0;
}
.right-half {
  height: 100%;
  background-color: grey;
}
</style>
