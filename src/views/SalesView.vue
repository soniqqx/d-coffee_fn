<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import axios from 'axios';
import type { SaleReportResult } from '@/types/SaleReport'
import saleReportService from '@/service/salereport'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);
const results = ref<SaleReportResult[]>([])

const chartData1 = ref({
    labels: [],
    datasets: [
        {
            label: 'Sales Report per Day',
            backgroundColor: '#f87979',
            data: []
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

async function getReportPerDayByMonthYear(month: string, year: string) {
    const res = await saleReportService.getSaleReportperDay({ month: month, year: year });
    console.log(res);

    if (res.data) {
        results.value = res.data.map((it: any) => {
            return {
                order_date: it.order_date,
                total_sum: it.total_sum
            }
        });
    }
    console.log(res.data);
    const labels = res.data.map((it: any) => {
        return it.order_date;
    });
    const data = res.data.map((it: any) => {
        return it.total_sum;
    });
    chartData1.value = {
        labels: labels,
        datasets: [
            {
                label: 'Sales Report per Day',
                backgroundColor: '#f87979',
                data: data
            }
        ]
    }
}

async function getReportPerMonthByYear(year: string) {
    const res = await saleReportService.getSaleReportperMonth({ year: year });
    console.log(res);

    if (res.data) {
        results.value = res.data.map((it: any) => {
            return {
                order_date: it.order_month,
                total_sum: it.total_sum
            }
        });
    }
    console.log(res.data);
    const labels = res.data.map((it: any) => {
        return it.order_month;
    });
    const data = res.data.map((it: any) => {
        return it.total_sum;
    });
    chartData2.value = {
        labels: labels,
        datasets: [
            {
                label: 'Sales Report per Month by Year',
                backgroundColor: '#f87979',
                data: data
            }
        ]
    }
}

async function getReportPerYear() {
    const res = await axios.get('http://localhost:3000/salereport/reportSaleperYear');
    console.log(res);
    const labels = res.data.map((it: any) => {
        return it.order_year;
    });
    const data = res.data.map((it: any) => {
        return it.total_sum;
    });
    console.log(labels, data);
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


const chartOptions = reactive({
    responsive: false,
    maintainAspectRatio: true
});

const month = ref('')
const year = ref('')
const year1 = ref('')

function confirmSearch(month: string, year: string) {
    console.log(month, year);
    getReportPerDayByMonthYear(month, year)
}

function confirmSearchMonth(year: string) {
    console.log(year);
    getReportPerMonthByYear(year)
}

onMounted(async () => {
    await getReportPerYear();
    // await getSaleReport2();
    // await getReportPerDayByMonthYear('04', '2024');
});
</script>

<template>
    <div></div>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="600" />
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="600" />
    <v-row>
        <v-col cols="1">
            <v-combobox label="Month" variant="outlined" v-model="month"
                :items="['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']"></v-combobox>
        </v-col>
        <v-col cols="1">
            <v-combobox label="Year" variant="outlined" v-model="year" :items="['2024', '2025']"></v-combobox>
        </v-col>
        <v-col cols="1">
            <v-btn prepend-icon="mdi-check-circle" height="50" elevated color="success"
                @click="confirmSearch(month, year)">
                Confirm
            </v-btn>
        </v-col>
        <v-col cols=9></v-col>
        <v-col>
            <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="600" />
        </v-col>
    </v-row>

    <v-row>
        <v-col cols="1">
            <v-combobox label="Year" variant="outlined" v-model="year1" :items="['2024', '2025']"></v-combobox>
        </v-col>
        <v-col cols="1">
            <v-btn prepend-icon="mdi-check-circle" height="50" elevated color="success"
                @click="confirmSearchMonth(year1)">
                Confirm
            </v-btn>
        </v-col>
        <v-col cols=9></v-col>
        <v-col>
            <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="600" />
        </v-col>
    </v-row>

    <v-row>
        <v-col cols=9></v-col>
        <v-col>
            <Bar id="my-chart-id" :options="chartOptions" :data="chartData3" width="600" />
        </v-col>
    </v-row>
</template>

<style scoped>
* {
    font-family: 'Kanit';
}
</style>
>>>>>>> 38433f023e55759857d76c8cedbab1c1e78e8a2e
