<script setup lang="ts">
import { ref } from 'vue'

const tab = ref(null)
</script>
<template>
  <v-tabs v-model="tab" align-tabs="start" color="brown">
    <v-tab :to="{ name: 'expense' }">Expense</v-tab>
    <v-tab :to="{ name: 'monthly-expense' }">Monthly Expenses</v-tab>
    <v-tab :to="{ name: 'annual-expense' }">Annual Expenses</v-tab>
    <!-- <v-tab :value="4">Others</v-tab> -->
    <!-- <v-tab :value="5">monthlyExpenses</v-tab>
        <v-tab :value="6">yearlyExpenses</v-tab> -->
    <v-spacer></v-spacer>
  </v-tabs>
</template>
<style>
div {
  font-family: 'Kanit';
}
</style>
