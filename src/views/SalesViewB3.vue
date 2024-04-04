<script setup lang="ts">
import { onMounted, reactive, ref, computed } from 'vue'
import { Bar, Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  ArcElement
} from 'chart.js'
import { PolarArea } from 'vue-chartjs'
import axios from 'axios'
import type { SaleReportResult } from '@/types/SaleReport'
import saleReportService from '@/service/salereport'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  ArcElement
)
const results = ref<SaleReportResult[]>([])
import type { User } from '@/types/User'
import { useAuthStore } from '@/stores/auth'
const userStore = useAuthStore()

onMounted(() => {
  userStore.getCurrentUser()
})

const chartData1 = ref({
  labels: [],
  datasets: [
    {
      label: 'Sales Report per Day',
      backgroundColor: '#8BC34A',
      data: []
    }
  ]
})

const chartData2 = ref({
  labels: [],
  datasets: [
    {
      label: 'Sales Report per Month by Year',
      backgroundColor: '#689F38',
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

const chartData4 = ref({
  labels: [],
  datasets: [
    {
      label: 'Sales Report per Year',
      backgroundColor: '#f87979',
      data: []
    }
  ]
})

const chartData5 = ref({
  labels: [],
  datasets: [
    {
      label: 'Total Sale Per Month',
      backgroundColor: '#f87979',
      data: []
    }
  ]
})
// const chartData2 = ref({
//     labels: [],
//     datasets: [
//         {
//             label: 'Data One',
//             backgroundColor: '#f87979',
//             data: []
//         }
//     ]
// })

// async function getSaleReport1() {
//     const res = await axios.get('http://localhost:3000/salereport/reportSalePerDay');
//     console.log(res);
// const labels = res.data.map((it: any) => {
//     return it.order_date;
// });
// const data = res.data.map((it: any) => {
//     return it.total_sum;
// });
//     console.log(labels, data);
//     chartData1.value = {
//         labels: labels,
//         datasets: [
//             {
//                 label: 'Sales Report per Day',
//                 backgroundColor: '#f87979',
//                 data: data
//             }
//         ]
//     }
// }

// async function getSaleReport2() {
// const res = await axios.get('http://localhost:3000/salereport/reportSalePerMonth');
// console.log(res);
// const labels = res.data.map((it: any) => {
//     return it.order_month;
// });
// const data = res.data.map((it: any) => {
//     return it.total_sum;
// });
// console.log(labels, data);
// chartData2.value = {
//     labels: labels,
//     datasets: [
//         {
//             label: 'Sales Report per Month',
//             backgroundColor: '#f87979',
//             data: data
//         }
//     ]
// }
// }

async function getReportTotalSaleMonth() {
  const res = await axios.get('http://localhost:3000/salereport/reportSaleTotalMonthB3')
  console.log(res)
  const labels = res.data.map((it: any) => {
    return it.branchId
  })
  const data = res.data.map((it: any) => {
    return it.total_sum
  })
  console.log(labels, data)
  chartData5.value = {
    labels: labels,
    datasets: [
      {
        label: 'Total Sale Per Month',
        backgroundColor: 'rgba(72,101,247,0.7)',
        data: data
      }
    ]
  }
}

async function getReportPerDayByMonthYear(month: string, year: string) {
  const res = await saleReportService.getSaleReportperDayB3({ month: month, year: year })
  console.log(res)

  if (res.data) {
    results.value = res.data.map((it: any) => {
      return {
        order_date: it.order_date,
        total_sum: it.total_sum
      }
    })
  }
  console.log(res.data)
  const labels = res.data.map((it: any) => {
    return it.order_date
  })
  const data = res.data.map((it: any) => {
    return it.total_sum
  })
  chartData1.value = {
    labels: labels,
    datasets: [
      {
        label: 'Sales Report per Day',
        backgroundColor: '#8BC34A',
        data: data
      }
    ]
  }
}

async function getReportPerMonthByYear(year: string) {
  const res = await saleReportService.getSaleReportperMonthB3({ year: year })
  console.log(res)

  if (res.data) {
    results.value = res.data.map((it: any) => {
      return {
        order_date: it.order_month,
        total_sum: it.total_sum
      }
    })
  }
  console.log(res.data)
  const labels = res.data.map((it: any) => {
    return it.order_month
  })
  const data = res.data.map((it: any) => {
    return it.total_sum
  })
  chartData2.value = {
    labels: labels,
    datasets: [
      {
        label: 'Sales Report per Month by Year',
        backgroundColor: '#689F38',
        data: data
      }
    ]
  }
}

async function getReportPerYear() {
  const res = await axios.get('http://localhost:3000/salereport/reportSaleperYearB3')
  console.log(res)
  const labels = res.data.map((it: any) => {
    return it.order_year
  })
  const data = res.data.map((it: any) => {
    return it.total_sum
  })
  console.log(labels, data)
  chartData3.value = {
    labels: labels,
    datasets: [
      {
        label: 'Sales Report per Year',
        backgroundColor: '#f87979',
        data: data
      }
    ]
  }
}

async function getReportTotalSale() {
  const res = await axios.get('http://localhost:3000/salereport/reportSaleTotalB3')
  console.log(res)
  const labels = res.data.map((it: any) => {
    return it.total_sale
  })
  const data = res.data.map((it: any) => {
    return it.total_sum
  })
  console.log(labels, data)
  chartData4.value = {
    labels: labels,
    datasets: [
      {
        label: 'Total Sales',
        backgroundColor: '#73fa6f',
        data: data
      }
    ]
  }
}

const chartOptions = reactive({
  responsive: false,
  maintainAspectRatio: true
})

const month = ref('')
const year = ref('')
const year1 = ref('')

function confirmSearch(month: string, year: string) {
  console.log(month, year)
  getReportPerDayByMonthYear(month, year)
}

function confirmSearchMonth(year: string) {
  console.log(year)
  getReportPerMonthByYear(year)
}

onMounted(async () => {
  await getReportPerYear()
  await getReportTotalSale()
  await getReportTotalSaleMonth()
  // await getSaleReport2();
  // await getReportPerDayByMonthYear('04', '2024');
})

const tab = ref(null)

// const filteredReport = computed(() => {
//   const searchLower = search.value.toLowerCase()
//   return formattedSalarys.value.filter(
//     (Salary) =>
//       (Salary.status.toLowerCase().includes(searchLower) &&
//         (tab.value === 1 || (tab.value === 2 && Salary.status === 'Pending'))) ||
//       (tab.value === 3 && Salary.status === 'Paid')
//   )
// })
const isBranch = computed(() => {
  const currentUser: User | null = userStore.getCurrentUser()
  if (currentUser !== null && currentUser !== undefined) {
    return currentUser.branch.id
  }
  return false
})
const isOwner = computed(() => {
  const currentUser: User | null = userStore.getCurrentUser()
  if (currentUser !== null && currentUser !== undefined) {
    return currentUser.roles.some((role) => role.name === 'Owner')
  }
  return false
})
</script>

<template>
  <v-tabs v-model="tab" color="brown" align-tabs="center" style="height: 60px">
    <v-tab
      :value="1"
      style="margin-right: 100px"
      class="custom-tab"
      :to="{ name: 'sales1' }"
      :disabled="isBranch != 1 && isOwner !== true"
      >Branch-1</v-tab
    >
    <v-tab
      :value="2"
      style="margin-right: 100px"
      class="custom-tab"
      :to="{ name: 'sales2' }"
      :disabled="isBranch != 2 && isOwner !== true"
      >Branch-2</v-tab
    >
    <v-tab
      :value="3"
      class="custom-tab"
      :to="{ name: 'sales3' }"
      :disabled="isBranch != 3 && isOwner !== true"
      >Branch-3</v-tab
    >
  </v-tabs>
  <v-row>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Yearly Sales</h1>
        <Bar id="my-chart-id" :options="chartOptions" :data="chartData3" width="500" height="300" />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Total income</h1>
        <Line
          id="my-chart-id"
          :options="chartOptions"
          :data="chartData4"
          width="500"
          height="300"
        />
      </v-card>
    </v-col>
    <v-col cols="4">
      <v-card elevation="10" rounded class="pa-5">
        <h1 style="text-align: center">Total Sale in Branch</h1>
        <PolarArea
          id="my-chart-id"
          :options="chartOptions"
          :data="chartData5"
          width="500"
          height="300"
        />
      </v-card>
    </v-col>
  </v-row>
  <v-card elevation="10" rounded class="mt-10 pa-5">
    <h1 style="text-align: center">Daily Sales</h1>
    <v-row elevation="10" rounded>
      <v-col cols="1">
        <v-combobox
          label="Month"
          variant="outlined"
          v-model="month"
          :items="['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']"
        ></v-combobox>
      </v-col>
      <v-col cols="1">
        <v-combobox
          label="Year"
          variant="outlined"
          v-model="year"
          :items="['2023', '2024', '2025']"
        ></v-combobox>
      </v-col>
      <v-col cols="1">
        <v-btn
          prepend-icon="mdi-check-circle"
          height="50"
          elevated
          color="success"
          @click="confirmSearch(month, year)"
        >
          Confirm
        </v-btn>
      </v-col>
      <v-col cols="9"></v-col>
      <v-col>
        <Bar
          id="my-chart-id"
          :options="chartOptions"
          :data="chartData1"
          width="1600"
          height="300"
        />
      </v-col>
    </v-row>
  </v-card>
  <v-card elevation="10" rounded class="mt-10 pa-5">
    <h1 style="text-align: center">Monthly Sales</h1>
    <v-row>
      <v-col cols="1">
        <v-combobox
          label="Year"
          variant="outlined"
          v-model="year1"
          :items="['2023', '2024', '2025']"
        ></v-combobox>
      </v-col>
      <v-col cols="1">
        <v-btn
          prepend-icon="mdi-check-circle"
          height="50"
          elevated
          color="success"
          @click="confirmSearchMonth(year1)"
        >
          Confirm
        </v-btn>
      </v-col>
      <v-col cols="9"></v-col>
      <v-col>
        <Bar
          id="my-chart-id"
          :options="chartOptions"
          :data="chartData2"
          width="1600"
          height="300"
        />
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>
* {
  font-family: 'Kanit';
}
</style>
