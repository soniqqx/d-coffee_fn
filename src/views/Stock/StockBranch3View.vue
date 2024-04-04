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
import { useStockReceiptStore } from '@/stores/stockreceipt'
import type {
  ExpenseReportPerYear,
  ExpenseReportPermonth,
  QtyReportPerMonth,
  RemainReportPerMonth,
  UsedReportPerMonth,
  showStockReceiptPerDay
} from '@/types/ReportStockGraph'

import StockReceiptService from '@/service/stockReceipt'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const results = ref<ExpenseReportPermonth[]>([])
const results1 = ref<ExpenseReportPerYear[]>([])
const results2 = ref<UsedReportPerMonth[]>([])
const results3 = ref<RemainReportPerMonth[]>([])
const results4 = ref<QtyReportPerMonth[]>([])
const results5 = ref<showStockReceiptPerDay[]>([])
const tab = ref('')
const tab1 = ref('')
const date = new Date()
const showStockExpenseReportPermonthDailog = ref(false)

const loading = ref(false)
const chartData1 = ref({
  labels: [''],
  datasets: [
    {
      label: 'Name Material',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData2 = ref({
  labels: [''],
  datasets: [
    {
      label: 'Month',
      backgroundColor: '#00ACC1',
      data: [0]
    }
  ]
})
const chartData3 = ref({
  labels: [1],
  datasets: [
    {
      label: 'Name Material',
      backgroundColor: '#EF5350',
      data: [0]
    }
  ]
})
const chartData4 = ref({
  labels: [''],
  datasets: [
    {
      label: 'Name Material',
      backgroundColor: '#283593',
      data: [0]
    }
  ]
})
const chartData5 = ref({
  labels: [''],
  datasets: [
    {
      label: 'Name Material',
      backgroundColor: '#7B1FA2',
      data: [0]
    }
  ]
})
const chartData6 = ref({
  labels: [''],
  datasets: [
    {
      label: 'Name Material',
      backgroundColor: '#B388FF',
      data: [0]
    }
  ]
})

async function showStockExpenseReportPermonthForOwnerB3(date: Date) {
    
  try {
    const res = await StockReceiptService.showStockExpenseReportPermonthForOwnerB3(date)
    // stockReceipts.value = res.data
    results.value = res.data
    console.log(results.value)
    results.value = results.value.map((it: ExpenseReportPermonth) => {
      return {
        MONTH: it.MONTH,
        name: it.name,
        total: it.total
      }
    })
    chartData1.value = {
      labels: results.value.map((it: any) => {
        return it.name
      }),
      datasets: [
        {
            label: 'Name Material',
          backgroundColor: '#f87979',
          data: results.value.map((it: any) => {
            return it.total
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}
async function showStockExpenseReportPerYear3(date: Date) {
    
  try {
    const res = await StockReceiptService.showStockExpenseReportPerYear3(date)
    // stockReceipts.value = res.data
    results1.value = res.data
    console.log(results.value)
    results1.value = results1.value.map((it: ExpenseReportPerYear) => {
      return {
        MONTH: it.MONTH,
        total: it.total
      }
    })
    chartData2.value = {
      labels: results1.value.map((it: any) => {
        return it.MONTH
      }),
      datasets: [
        {
            label: 'Month',
          backgroundColor: '#00ACC1',
          data: results1.value.map((it: any) => {
            return it.total
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}
async function showStockUsedReportPerMonthForOwner3(date: Date) {
    
  try {
    const res = await StockReceiptService.showStockUsedReportPerMonthForOwner3(date)
    // stockReceipts.value = res.data
    results2.value = res.data
    console.log(results.value)
    results2.value = results2.value.map((it: UsedReportPerMonth) => {
      return {
        MONTH: it.MONTH,
        name: it.name,
        TotalUsed: it.TotalUsed
      }
    })
    chartData3.value = {
      labels: results2.value.map((it: any) => {
        return it.name
      }),
      datasets: [
        {
            label: 'Name Material',
          backgroundColor: '#EF5350',
          data: results2.value.map((it: any) => {
            return it.TotalUsed
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}
async function showStockRemainPerMonthForOwner3(date: Date) {
    
  try {
    const res = await StockReceiptService.showStockRemainPerMonthForOwner3(date)
    // stockReceipts.value = res.data
    results3.value = res.data
    console.log(results3.value)
    results3.value = results3.value.map((it: RemainReportPerMonth) => {
      return {
        checkStockDate: it.checkStockDate,
        name: it.name,
        remain: it.remain
      }
    })
    chartData4.value = {
      labels: results3.value.map((it: any) => {
        return it.name
      }),
      datasets: [
        {
            label: 'Name Material',
          backgroundColor: '#283593',
          data: results3.value.map((it: any) => {
            return it.remain
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}
async function showStockQtyPerMonthForOwner3(date: Date) {
   
  try {
    const res = await StockReceiptService.showStockQtyPerMonthForOwner3(date)
    // stockReceipts.value = res.data
    results4.value = res.data
    console.log(results.value)
    results4.value = results4.value.map((it: QtyReportPerMonth) => {
      return {
        month: it.month,
        name: it.name,
        totalQuantity: it.totalQuantity
      }
    })
    chartData5.value = {
      labels: results4.value.map((it: any) => {
        return it.name
      }),
      datasets: [
        {
            label: 'Name Material',
          backgroundColor: '#7B1FA2',
          data: results4.value.map((it: any) => {
            return it.totalQuantity
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}
async function showStockReportPerDay3(date: Date) {
    
  try {
    const res = await StockReceiptService.showStockReportPerDay3(date)
    // stockReceipts.value = res.data
    results5.value = res.data
    console.log(results.value)
    results5.value = results5.value.map((it: showStockReceiptPerDay) => {
      return {
        receiptDate: it.receiptDate,
        name: it.name,
        quantity: it.quantity,
        price: it.price,
        total_value: it.total_value
      }
    })
    chartData6.value = {
      labels: results5.value.map((it: any) => {
        return it.name
      }),
      datasets: [
        {
            label: 'Name Material',
          backgroundColor: '#B388FF',
          data: results5.value.map((it: any) => {
            return it.total_value
          })
        }
      ]
    }
  } catch (error) {
    console.error(error)
  }
}

const chartOptions = reactive({
  responsive: false,
  maintainAspectRatio: true
})
function closeDialog(){
    showStockExpenseReportPermonthDailog.value=false
}
onMounted(async () => {
  await showStockExpenseReportPermonthForOwnerB3(date)
  await showStockExpenseReportPerYear3(date)
  await showStockUsedReportPerMonthForOwner3(date)
  await showStockRemainPerMonthForOwner3(date)
  await showStockQtyPerMonthForOwner3(date)
  await showStockReportPerDay3(date)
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
  <h1 style="text-align: center">Graph Branch3</h1>
  <br />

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
                v-model="date"
                :readonly="loading"
                :rules="[(v) => !!v || 'required']"
                class="mb-2"
                label="Open Date"
                variant="outlined"
                type="Date"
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
                @click="
                  showStockExpenseReportPermonthForOwnerB3(date),
                    showStockExpenseReportPerYear3(date),
                    showStockUsedReportPerMonthForOwner3(date),
                    showStockRemainPerMonthForOwner3(date),
                    showStockQtyPerMonthForOwner3(date),
                    showStockReportPerDay3(date),
                    closeDialog()
                "
                class="ms-10"
                color="success"
                >Save</v-btn
              >
            </v-form>
          </v-sheet>
        </v-dialog>
      </v-btn>
    </v-col>
    </v-row>
    <v-col cols="9"></v-col>
    <v-row>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Material Cost Per Month</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="500" height="300" />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Material Cost Per Year</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="500" height="300" />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Used Material Per Month</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData3" width="500" height="300" />
      </v-card>
    </v-col>
  </v-row>
  <v-row>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Remaining Material Per Month</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData4" width="500" height="300" />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Material Cost By Year</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData5" width="500" height="300" />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Daily Stock Order</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData6" width="500" height="300" />
      </v-card>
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
