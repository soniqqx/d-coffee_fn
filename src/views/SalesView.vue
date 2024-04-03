<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import axios from 'axios';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);
const chartData1  = ref({
        labels: [],
        datasets: [
            {
                label: 'Data One',
                backgroundColor: '#f87979',
                data: []
            }
        ]
    })

const chartData2  = ref({
        labels: [],
        datasets: [
            {
                label: 'Data One',
                backgroundColor: '#f87979',
                data: []
            }
        ]
})

async function getSaleReport1() {
    const res = await axios.get('http://localhost:3000/salereport/reportSalePerDay');
    console.log(res);
    const labels = res.data.map((it: any) => {
        return it.order_date;
    });
    const data = res.data.map((it: any) => {
        return it.total_sum;
    });
    console.log(labels, data);
    chartData1.value  = {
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

async function getSaleReport2() {
    const res = await axios.get('http://localhost:3000/salereport/reportSalePerMonth');
    console.log(res);
    const labels = res.data.map((it: any) => {
        return it.order_month;
    });
    const data = res.data.map((it: any) => {
        return it.total_sum;
    });
    console.log(labels, data);
    chartData2.value  = {
        labels: labels,
        datasets: [
            {
                label: 'Sales Report per Month',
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

onMounted(async () => {
    await getSaleReport1();
    await getSaleReport2();
});
</script>

<template>
    <div></div>
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData1" width="600" />
    <Bar id="my-chart-id" :options="chartOptions" :data="chartData2" width="600" />

</template>