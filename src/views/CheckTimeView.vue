<script setup lang="ts">
import axios from 'axios'
import { ref, computed, onMounted } from 'vue'

type CheckWorkHour = {
  employeeId: number
  name: string
  password: string
  role: Role
  timein: Date | string
  timeout: Date | string
  timework: number | string
  status: status
}
type Role = 'barista' | 'cashier'

type status = 'intime' | 'late' | 'timeout'

const page = ref(1)
const itemsPerPage = ref<any>(8)

const items = ref<CheckWorkHour[]>([])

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

const checkInDialog = ref(false)
const checkOutDialog = ref(false)
const checkInData = ref({ name: '', password: '' })
const checkOutData = ref({ name: '', password: '' })

async function checkIn() {
  const user = items.value.find(
    (item) => item.name === checkInData.value.name && item.password === checkInData.value.password
  )
  if (user) {
    const currentTime = new Date()
    // Check if user has already checked in but not timeout
    if (user.timein && !user.timeout) {
      alert('User has already checked in but not timeout. Cannot check in again until timeout.')
    } else {
      if (!user.timein) {
        user.timein = currentTime
        checkInDialog.value = false

        // Call API to save check-in data
        try {
          await axios.post('http://localhost:3000/checktime/checkin', {
            employeeId: user.employeeId,
            name: user.name,
            password: user.password,
            role: user.role,
            checkIn: currentTime,
            status: 'intime' // Assuming all check-ins are considered 'intime'
          })
          fetchData()
          console.log('Check-in data saved successfully')
        } catch (error) {
          console.error('Error while saving check-in data:', error)
        }
      } else {
        // Check if user has already timeout
        if (!user.timeout) {
          // If not, do nothing
          checkInDialog.value = false
        } else {
          // If yes, allow check-in again
          const newUser = { ...user }
          newUser.timein = currentTime
          newUser.timeout = ''
          items.value.push(newUser)
          checkInDialog.value = false
        }
      }
    }
  } else {
    alert('Invalid name or password')
  }
}

async function checkOut() {
  const user = items.value.find(
    (item) => item.name === checkOutData.value.name && item.password === checkOutData.value.password
  )

  if (user) {
    if (user.status !== 'intime') {
      alert('User has already timed out or not checked in yet.')
      return
    }

    const currentTime = new Date()

    try {
      await axios.put(`http://localhost:3000/checktime/checkout/${user.employeeId}`, {
        checkOut: currentTime,
        status: 'timeout',
        workHours: user.timework
      })

      console.log('Check-out data saved successfully')
      user.timeout = currentTime
      user.status = 'timeout'
      const checkInTime = new Date(user.timein)
      const checkOutTime = new Date(user.timeout)

      if (!isNaN(checkInTime.getTime()) && !isNaN(checkOutTime.getTime())) {
        const millisecondsWorked = checkOutTime.getTime() - checkInTime.getTime()
        const hoursWorked = millisecondsWorked / (1000 * 60 * 60) // convert milliseconds to hours
        user.timework = hoursWorked.toFixed(2)

        console.log('timework', user.timework)
      }
      fetchData()
    } catch (error) {
      console.error('Error while saving check-out data:', error)
    }
  } else {
    alert('Invalid name or password')
  }

  checkOutDialog.value = false
}

function initialize() {
  items.value = [
    {
      employeeId: 1,
      name: 'bie',
      password: 'pass',
      role: 'barista',
      timein: '',
      timeout: '',
      status: 'intime',
      timework: 0
    },
    {
      employeeId: 2,
      name: 'nui',
      password: 'pass1',

      role: 'barista',
      timein: '',
      timeout: '',
      status: 'intime',
      timework: 0
    },
    {
      employeeId: 3,
      name: 'nui',
      password: 'pass',

      role: 'barista',
      timein: '',
      timeout: '',
      status: 'intime',
      timework: 0
    },
    {
      employeeId: 4,
      name: 'moi',
      password: 'pass',
      role: 'barista',
      timein: '',
      timeout: '',
      status: 'intime',
      timework: 0
    }
  ]
}

// const filteredItems = computed(() => {
//   return items.value.filter((item) => item.timein || item.timeout)
// })
const items2 = ref<CheckWorkHour[]>([])
async function fetchData() {
  try {
    const response = await axios.get('http://localhost:3000/checktime') // adjust the URL as per your API
    items2.value = response.data // assuming the response is an array of CheckWorkHour objects
    // console.log(items2.value)
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

onMounted(() => {
  initialize()
  fetchData()
})
</script>

<template>
  <div>
    <!-- Data -->
    <div class="text-center">
      <h1 style="text-align: left">Working Attendance</h1>
    </div>

    <!-- Buttons for Check-In and Check-Out -->
    <v-btn large color="success" @click="checkInDialog = true">
      <v-icon>mdi-login</v-icon>
      Check In
    </v-btn>
    <v-btn large color="error" @click="checkOutDialog = true" class="ml-6">
      Check Out
      <v-icon>mdi-logout</v-icon>
    </v-btn>

    <!-- Check-In Dialog -->
    <v-dialog v-model="checkInDialog" max-width="500">
      <!-- Check-In Dialog Content -->
      <v-card>
        <v-card-title class="text-h5">Check In</v-card-title>
        <v-card-text>
          <v-text-field v-model="checkInData.name" label="Name"></v-text-field>
          <v-text-field
            v-model="checkInData.password"
            label="Password"
            type="password"
          ></v-text-field>
        </v-card-text>
        <v-card-actions class="align-center">
          <v-btn color="primary" @click="checkIn" class="ml-10">Submit</v-btn>
          <v-btn color="error" @click="checkInDialog = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Check-Out Dialog -->
    <v-dialog v-model="checkOutDialog" max-width="500">
      <!-- Check-Out Dialog Content -->
      <v-card>
        <v-card-title class="text-h5">Check Out</v-card-title>
        <v-card-text>
          <v-text-field v-model="checkOutData.name" label="Name"></v-text-field>
          <v-text-field
            v-model="checkOutData.password"
            label="Password"
            type="password"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" @click="checkOut" class="ml-10">Submit</v-btn>
          <v-btn color="error" @click="checkOutDialog = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Data Table -->
    <v-data-table :headers="headers" :items="items2">
      <!-- Table Content -->
      <template v-slot:[`item.employeeId`]="{ item }">
        <span>{{ item.employeeId }}</span>
      </template>
      <template v-slot:[`item.actions`]="{ index }">
        <span>{{ index + 1 }}</span>
      </template>
      <template v-slot:[`item.timein`]="{ item }">
        <span>{{ item.timein ? new Date(item.timein).toLocaleString() : '-' }}</span>
      </template>
      <template v-slot:[`item.timeout`]="{ item }">
        <span>{{ item.timeout ? new Date(item.timeout).toLocaleString() : '-' }}</span>
      </template>
      <template v-slot:[`item.timework`]="{ item }">
        <span>{{ item.timework ? item.timework + ' hours' : '-' }}</span>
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
