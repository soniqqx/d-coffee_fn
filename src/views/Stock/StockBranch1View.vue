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
import { useCheckStockStore } from '@/stores/checkstock'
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
const showStockExpenseReportPeryearDailog = ref(false)
const loading = ref(false)
const StockReceiptStore = useStockReceiptStore()
const stockReceiptsGraph = ref<ExpenseReportPermonth[]>([])
const stockReceiptsGraph1 = ref<ExpenseReportPerYear[]>([])
const stockReceiptsGraph2 = ref<UsedReportPerMonth[]>([])
const stockReceiptsGraph3 = ref<RemainReportPerMonth[]>([])
const stockReceiptsGraph4 = ref<QtyReportPerMonth[]>([])
const stockReceiptsGraph5 = ref<showStockReceiptPerDay[]>([])

const chartData1 = ref({
  labels: [''],
  datasets: [
    {
      label: 'material cost by month',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData2 = ref({
  labels: [''],
  datasets: [
    {
      label: 'ราคาสั่งซื้อวัตถุดิบทั้งหมดในแต่ละเดือน',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData3 = ref({
  labels: [1],
  datasets: [
    {
      label: 'Sales Report per Year',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData4 = ref({
  labels: [''],
  datasets: [
    {
      label: 'ราคาสั่งซื้อวัตถุดิบทั้งหมดในแต่ละเดือน',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData5 = ref({
  labels: [''],
  datasets: [
    {
      label: 'ราคาสั่งซื้อวัตถุดิบทั้งหมดในแต่ละเดือน',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})
const chartData6 = ref({
  labels: [''],
  datasets: [
    {
      label: 'ราคาสั่งซื้อวัตถุดิบทั้งหมดในแต่ละเดือน',
      backgroundColor: '#f87979',
      data: [0]
    }
  ]
})

async function StockExpenseReportPermonth(date: Date) {
    try {
      const res = await StockReceiptService.showStockExpenseReportPermonthForOwnerB1(date)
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
        label: 'material cost by month',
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

async function showStockExpenseReportPerYear() {
  showStockExpenseReportPeryearDailog.value = false
  await StockReceiptService.showStockUsedReportPerMonthForOwner1(date)
  results1.value = StockReceiptStore.stockReceiptsGraph1.map((it: ExpenseReportPerYear) => {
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
        label: 'Material cost By Year',
        backgroundColor: '#1E88E5',
        data: results1.value.map((it: any) => {
          return it.total
        })
      }
    ]
  }
}
async function showStockUsedReportPerMonth() {
  showStockExpenseReportPeryearDailog.value = false
  await StockReceiptService.showStockRemainPerMonthForOwner1(date)
  results2.value = StockReceiptStore.stockReceiptsGraph2.map((it: UsedReportPerMonth) => {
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
        label: 'Material Used Per Month',
        backgroundColor: '#1E88E5',
        data: results2.value.map((it: any) => {
          return it.TotalUsed
        })
      }
    ]
  }
}
async function showStockRemainPerMonth() {
  showStockExpenseReportPeryearDailog.value = false
  await StockReceiptService.showStockQtyPerMonthForOwner1(date)
  results3.value = StockReceiptStore.stockReceiptsGraph3.map((it: RemainReportPerMonth) => {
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
        label: 'Material Used Per Month',
        backgroundColor: '#1E88E5',
        data: results3.value.map((it: any) => {
          return it.remain
        })
      }
    ]
  }
}
async function showStockQtyPerMonth() {
  showStockExpenseReportPeryearDailog.value = false
  await StockReceiptService.showStockExpenseReportPerYear1(date)
  results4.value = StockReceiptStore.stockReceiptsGraph4.map((it: QtyReportPerMonth) => {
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
        label: 'Material Used Per Month',
        backgroundColor: '#1E88E5',
        data: results4.value.map((it: any) => {
          return it.totalQuantity
        })
      }
    ]
  }
}
async function showStockReportPerDay() {
  showStockExpenseReportPeryearDailog.value = false
  await StockReceiptService.showStockReportPerDay1(date)
  results5.value = StockReceiptStore.stockReceiptsGraph5.map((it: showStockReceiptPerDay) => {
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
        label: 'Material Used Per Month',
        backgroundColor: '#1E88E5',
        data: results5.value.map((it: any) => {
          return it.total_value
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
  await StockExpenseReportPermonth(date)
  await showStockExpenseReportPerYear()
  await showStockUsedReportPerMonth()
  await showStockRemainPerMonth()
  await showStockQtyPerMonth()
  await showStockReportPerDay()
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
  <h1 style="text-align: center">Graph</h1>
  <br />
  <v-tabs v-model="tab1" align-tabs="center" color="deep-purple-accent-4">
    <div>
      <v-tab style="color: black" :to="{ name: 'graph-branch1stock' }">Branch1</v-tab>
      <v-tab style="color: black" :to="{ name: 'graph-branch2stock' }">Branch2</v-tab>
      <v-tab style="color: black" :to="{ name: 'graph-branch3stock' }">Branch3</v-tab>
    </div>
  </v-tabs>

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
                    StockExpenseReportPermonth(date),
                    StockReceiptService.showStockUsedReportPerMonthForOwner1(date),
                    StockReceiptService.showStockRemainPerMonthForOwner1(date),
                    StockReceiptService.showStockQtyPerMonthForOwner1(date),
                    StockReceiptService.showStockExpenseReportPerYear1(date),
                    StockReceiptService.showStockReportPerDay1(date)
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
    <v-col cols="9"></v-col>
    <v-col>
      <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="1600" height="300" />
    </v-col>
  </v-row>
  <br />
  <h1 style="text-align: center">Material cost By Year</h1>

  <v-col>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="1600" height="300" />
  </v-col>
  <v-col>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData3" width="1600" height="300" />
  </v-col>
  <v-col>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData4" width="1600" height="300" />
  </v-col>
  <v-col>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData5" width="1600" height="300" />
  </v-col>
  <v-col>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData6" width="1600" height="300" />
  </v-col>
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
