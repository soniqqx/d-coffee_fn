<script setup lang="ts">
import axios from 'axios'
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const userStore = useAuthStore()

console.log(
  //   userStore.getCurrentUser()?.fullName,
  //   userStore.getCurrentUser()?.id,
  userStore.getCurrentUser()?.roles
)

const page = ref(1)
const itemsPerPage = ref<any>(8)

const items = ref<[]>([])

const headers = [
  { title: 'ID', key: 'actions', sortable: false },
  {
    title: 'Employee ID',
    key: 'employeeId'
  },
  {
    title: 'Name',
    key: 'name'
  },
  {
    title: 'Position',
    key: 'role'
  },
  {
    title: 'Check In',
    key: 'checkIn'
  },
  {
    title: 'Check Out',
    key: 'checkOut'
  },
  {
    title: 'Work Hours',
    key: 'workHours'
  }
]

const pageCount = computed(() => {
  return Math.ceil(items.value.length / itemsPerPage.value)
})

async function checkIn() {
  const user: any = userStore.getCurrentUser()
  if (user) {
    const currentTime = new Date()
    if (user.timein && !user.timeout) {
      // เพิ่มเงื่อนไขการตรวจสอบการ check-in และยังไม่มีการ check-out
      alert(
        'User has already checked in but not checked out. Cannot check in again until checked out.'
      )
    } else {
      if (!user.timein) {
        user.timein = currentTime

        try {
          await axios.post('http://localhost:3000/checktime/checkin', {
            employeeId: user.id,
            name: user.fullName,
            role: user.roles,
            checkIn: currentTime,
            status: 'timein'
          })

          console.log('Check-in data saved successfully', user.timein)
          fetchData()
        } catch (error) {
          console.error('Error while saving check-in data:', error)
        }
      } else {
        alert('User has already checked in.')
      }
    }
  }
}

async function checkOut() {
  const user: any = userStore.getCurrentUser()
  if (user) {
    await fetchData()
    const currentTime = new Date()
    console.log('Time', user.timein)
    try {
      await axios.put(`http://localhost:3000/checktime/checkout/${user.id}`, {
        checkOut: currentTime,
        status: 'timeout'
      })

      console.log('Check-out data saved successfully')

      // Update local user object
      user.timeout = currentTime

      fetchData() // Refresh data after checkout
    } catch (error) {
      console.error('Error while saving check-out data:', error)
    }
  }
}

const items2 = ref<[]>([])
async function fetchData() {
  try {
    const response = await axios.get('http://localhost:3000/checktime')
    items2.value = response.data
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div>
    <div class="text-center">
      <h1 style="text-align: left">Working Attendance</h1>
    </div>

    <v-btn large color="success" @click="checkIn">
      <v-icon>mdi-login</v-icon>
      Check In
    </v-btn>
    <v-btn large color="error" @click="checkOut" class="ml-6">
      Check Out
      <v-icon>mdi-logout</v-icon>
    </v-btn>

    <v-data-table :headers="headers" :items="items2">
      <template v-slot:[`item.actions`]="{ index }">
        <span>{{ index + 1 }}</span>
      </template>
      <template v-slot:bottom>
        <div class="text-center pt-2">
          <v-pagination v-model="page" :length="pageCount"></v-pagination>
        </div>
      </template>
    </v-data-table>
  </div>
</template>

<style scoped>
.left-half {
  height: 100%;
  background-color: #f0f0f0;
}

.right-half {
  height: 100%;
  background-color: grey;
}

.v-btn {
  font-family: Verdana, sans-serif;
}

div {
  font-family: 'Kanit';
}

.v-btn {
  width: 200px;
  height: 75px;
  color: white;
  font-family: Verdana, sans-serif;
}
</style>
