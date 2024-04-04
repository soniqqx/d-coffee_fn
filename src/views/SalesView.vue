<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import type { User } from '@/types/User';
import { computed, onMounted, ref } from 'vue';

const userStore = useAuthStore()

onMounted(() => {
    userStore.getCurrentUser()
})

const isEmployee = computed(() => {
    const currentUser: User | null = userStore.getCurrentUser()
    if (currentUser !== null && currentUser !== undefined) {
        return currentUser.roles.some((role) => role.name === 'Employee')
    }
    return false
})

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
    <div>
        <!-- {{ userStore.getCurrentUser() }} -->
    </div>
</template>

<style scoped>
* {
    font-family: 'Kanit';
}
</style>