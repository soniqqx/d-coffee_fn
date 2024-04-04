<script setup lang="ts">
import { ref } from 'vue';

const tab = ref(null)
</script>
<template>
    <div>
        <v-tabs v-model="tab" color="brown" align-tabs="center" style="height: 60px;">
            <v-tab :value="1" style="margin-right: 100px;" class="custom-tab" :to="{ name: 'sales1' }">Branch-1</v-tab>
            <v-tab :value="2" style="margin-right: 100px;" class="custom-tab" :to="{ name: 'sales2' }">Branch-2</v-tab>
            <v-tab :value="3" class="custom-tab" :to="{ name: 'sales3' }">Branch-3</v-tab>
        </v-tabs>
    </div>
</template>

<style scoped>
* {
    font-family: 'Kanit';
}
</style>