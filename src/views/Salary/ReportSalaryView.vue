<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import axios from 'axios';
import type { SalaryReportResult } from '@/types/SalaryReport'
import salaryReportService from '@/service/salaryreport'
import { useAuthStore } from '@/stores/auth'
const authStore = useAuthStore()
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);
const results = ref<SalaryReportResult[]>([])
const idUser = authStore.getCurrentUser()?.id;
const chartData1 = ref({
    labels: [],
    datasets: [
        {
            label: 'Salarys Report per Day',
            backgroundColor: '#f87979',
            data: []
        }
    ]
})

const chartData2 = ref({
    labels: [],
    datasets: [
        {
            label: 'Salarys Report per Month by Year',
            backgroundColor: '#f87979',
            data: []
        }
    ]
})


async function getReportPerDayByMonthYear(month: string, year: string) {
    const res = await salaryReportService.getSalaryReportperDay({ month: month, year: year });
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
                label: 'Salarys Report per Day',
                backgroundColor: '#f87979',
                data: data
            }
        ]
    }
}

async function getReportPerMonthByYear(year: string) {
    const res = await salaryReportService.getSalaryReportperMonth({
        year: year,
        month: ''
    });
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
                label: 'Salarys Report per Month by Year',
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
    // await getSalaryReport1();
    // await getSalaryReport2();
    // await getReportPerDayByMonthYear('04', '2024');
});
</script>

<template>
    <v-dialog v-model="dialog" persistent width="1024">
        <template v-slot:activator="{ props }">
            <v-card-title class="d-flex align-center pe-2">
                <v-icon icon="mdi-account-cash"></v-icon> &nbsp; Salary
                <v-spacer></v-spacer>

                <!-- search -->
                <!-- <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" density="compact" label="Search"
                    single-line flat hide-details variant="solo-filled"></v-text-field>
                <v-btn class="ma-2" style="background-color: rgb(139, 82, 38)" v-bind="props">
                    <v-icon icon="mdi-cash-plus" size="25px" class="mr-2"></v-icon>
                    <div style="text-align: left">New Salary</div>
                </v-btn> -->
            </v-card-title>
            <v-tabs v-model="tab" color="brown">
                <v-tab style="color: black" :to="{ name: 'salary' }">Total</v-tab>
                <v-tab style="color: black" :to="{ name: 'pending' }">Pending</v-tab>
                <v-tab style="color: black" :to="{ name: 'paid' }">Paid</v-tab>
                <v-tab style="color: black" :to="{ name: 'graph-salary' }">Summary</v-tab>
            </v-tabs>
        </template>
    </v-dialog>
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
    <!-- <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="600" /> -->
</template>

<style scoped>
* {
    font-family: 'Kanit';
}
</style>