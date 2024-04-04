<script setup lang="ts">
import axios from 'axios'
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const userStore = useAuthStore()

const isAdmin = computed(() => {
  const currentUser: User | null = userStore.getCurrentUser()
  if (currentUser !== null && currentUser !== undefined) {
    return currentUser.roles.some((role) => role.name === 'Manager')
  }
  return false
})

console.log(
  //   userStore.getCurrentUser()?.fullName,
  //   userStore.getCurrentUser()?.id,
  userStore.getCurrentUser()?.roles
)

const page = ref(1)
const itemsPerPage = ref<any>(8)

const items = ref<[]>([])

import type { User } from '@/types/User'

const headers = [
  { title: 'ID', key: 'id', sortable: false },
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
    // key: (item: any | User) => item.roles.map((r: any) => r.name).join(',')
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

const userCheckInOutData = ref<any>({})

// async function checkIn() {
//   const user: any = userStore.getCurrentUser()
//   if (user) {
//     const currentTime = new Date()
//     if (
//       userCheckInOutData.value[user.id] &&
//       userCheckInOutData.value[user.id].checkIn &&
//       !userCheckInOutData.value[user.id].checkOut
//     ) {
//       // เพิ่มเงื่อนไขการตรวจสอบการ check-in และยังไม่มีการ check-out
//       alert(
//         'User has already checked in but not checked out. Cannot check in again until checked out.'
//       )
//     } else {
//       if (!user.timein) {
//         user.timein = currentTime
//         console.log('user.timein@IN', user.timein)
//         try {
//           await axios.post('http://localhost:3000/checktime/checkin', {
//             employeeId: user.id,
//             name: user.fullName,
//             role: user.roles,
//             checkIn: currentTime,
//             status: 'intime'
//           })

//           console.log('Check-in data saved successfully')
//           userCheckInOutData.value = {
//             ...userCheckInOutData.value,
//             [user.id]: { checkIn: currentTime }
//           }
//           fetchData()
//         } catch (error) {
//           console.error('Error while saving check-in data:', error)
//         }
//       } else {
//         alert('User has already checked in.')
//       }
//     }
//   }
// }

// async function checkOut() {
//   const user: any = userStore.getCurrentUser()
//   if (user) {
//     await fetchData()
//     const currentTime = new Date()
//     console.log('TimeINonOUT', user.timein)
//     try {
//       if (userCheckInOutData.value[user.id] && userCheckInOutData.value[user.id].checkIn) {
//         // ตรวจสอบว่ามีข้อมูลการลงเวลาเข้าของผู้ใช้นี้ใน userCheckInOutData และมีข้อมูล checkIn
//         const checkInTime = new Date(userCheckInOutData.value[user.id].checkIn)
//         const workHours = (currentTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60) / 2 // แปลงเป็นชั่วโมง

//         await axios.put(`http://localhost:3000/checktime/checkout/${user.id}`, {
//           checkOut: currentTime,
//           status: 'timeout',
//           workHours: workHours.toFixed(2)
//         })

//         // Update local user object
//         user.timeout = currentTime
//         userCheckInOutData.value = {
//           ...userCheckInOutData.value,
//           [user.id]: { ...userCheckInOutData.value[user.id], checkOut: currentTime }
//         }
//         fetchData() // Refresh data after checkout
//         console.log('Check-out data saved successfully', user.timeout)
//         console.log('Check-in time:', userCheckInOutData.value[user.id].checkIn)
//         console.log('Check-out time:', userCheckInOutData.value[user.id].checkOut)
//         console.log('Work hours:', workHours.toFixed(2)) // แสดงเวลาการทำงานในรูปแบบทศนิยม 2 ตำแหน่ง
//       } else {
//         // กรณีที่ไม่มีข้อมูลการลงเวลาเข้าของผู้ใช้หรือไม่มีข้อมูล checkIn
//         alert('Please check in before checking out.')
//       }
//     } catch (error) {
//       console.error('Error while saving check-out data:', error)
//     }
//   }
// }

// const currentUserId = ref<number | null>(null)

// onMounted(() => {
//   const currentUser = userStore.getCurrentUser()
//   if (currentUser) {
//     currentUserId.value = currentUser.id
//   }
// })

// const items2 = ref<any[]>([]) // กำหนดให้ items2 เป็น Array ของประเภทของข้อมูลที่คุณคาดหวัง

// async function fetchData() {
//   try {
//     const response = await axios.get('http://localhost:3000/checktime')
//     items2.value = response.data // กำหนดค่าข้อมูลที่ได้รับมาให้กับ items2
//   } catch (error) {
//     console.error('Error fetching data:', error)
//   }
// }

// onMounted(() => {
//   fetchData()
// })
async function checkIn() {
  const user: any = userStore.getCurrentUser()
  if (user) {
    const currentTime = new Date()
    if (
      userCheckInOutData.value[user.id] &&
      userCheckInOutData.value[user.id].checkIn &&
      !userCheckInOutData.value[user.id].checkOut
    ) {
      alert(
        'User has already checked in but not checked out. Cannot check in again until checked out.'
      )
    } else {
      if (!user.timein) {
        user.timein = currentTime
        localStorage.setItem('userCheckInTime', currentTime.toString())
        console.log('user.timein@IN', user.timein)
        try {
          await axios.post('http://localhost:3000/checktime/checkin', {
            employeeId: user.id,
            name: user.fullName,
            role: user.roles,
            checkIn: currentTime,
            status: 'intime'
          })

          console.log('Check-in data saved successfully')
          userCheckInOutData.value = {
            ...userCheckInOutData.value,
            [user.id]: { checkIn: currentTime }
          }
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
    console.log('TimeINonOUT', user.timein)
    try {
      if (userCheckInOutData.value[user.id] && userCheckInOutData.value[user.id].checkIn) {
        const checkInTime = new Date(userCheckInOutData.value[user.id].checkIn)
        const workHours = (currentTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60) / 2

        await axios.put(`http://localhost:3000/checktime/checkout/${user.id}`, {
          checkOut: currentTime,
          status: 'timeout',
          workHours: workHours.toFixed(2)
        })

        user.timeout = currentTime
        userCheckInOutData.value = {
          ...userCheckInOutData.value,
          [user.id]: { ...userCheckInOutData.value[user.id], checkOut: currentTime }
        }
        localStorage.removeItem('userCheckInTime')
        fetchData()
        console.log('Check-out data saved successfully', user.timeout)
        console.log('Check-in time:', userCheckInOutData.value[user.id].checkIn)
        console.log('Check-out time:', userCheckInOutData.value[user.id].checkOut)
        console.log('Work hours:', workHours.toFixed(2))
      } else {
        alert('Please check in before checking out.')
      }
    } catch (error) {
      console.error('Error while saving check-out data:', error)
    }
  }
}

const currentUserId = ref<number | null>(null)

onMounted(() => {
  const currentUser = userStore.getCurrentUser()
  if (currentUser) {
    currentUserId.value = currentUser.id
    const userCheckInTime = localStorage.getItem('userCheckInTime')
    if (userCheckInTime) {
      userCheckInOutData.value = {
        ...userCheckInOutData.value,
        [currentUser.id]: { checkIn: new Date(userCheckInTime) }
      }
    }
    fetchData()
  }
})

const items2 = ref<any[]>([])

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

    <v-btn large color="success" @click="checkIn" class="ma-5">
      <v-icon>mdi-login</v-icon>
      Check In
    </v-btn>
    <v-btn large color="error" @click="checkOut" class="ml-6">
      Check Out
      <v-icon>mdi-logout</v-icon>
    </v-btn>

    <v-data-table :headers="headers" :items="items2" class="ma-5">
      <template v-slot:[`item.actions`]="{ index }">
        <span>{{ index + 1 }}</span>
      </template>
      <tr>
        <!-- Render table row based on item properties -->
        <th>ID</th>
        <th>Employee ID</th>
        <th>Name</th>
        <th>Position</th>
        <th>Check In</th>
        <th>Check Out</th>
        <th>Work Hours</th>
      </tr>
      <br />
      <template v-if="isAdmin">
        <!-- Check if the user is an admin -->
        <template v-for="item in items2" :key="item.id">
          <tr>
            <!-- Render table row based on item properties -->
            <td class="center">{{ item.id }}</td>
            <td class="center">{{ item.employeeId }}</td>
            <td class="center">{{ item.name }}</td>
            <td class="center">{{ item.role }}</td>
            <!-- Assuming 'role' contains the position -->
            <td class="center">{{ item.checkIn }}</td>
            <td class="center">{{ item.checkOut }}</td>
            <td class="center">{{ item.workHours }}</td>
          </tr>
          <br />
        </template>
      </template>
      <template v-else>
        <!-- Check if the user is not an admin -->
        <template v-for="item in items2" :key="item.id">
          <template v-if="item.employeeId === currentUserId">
            <tr>
              <!-- Render table row based on item properties -->
              <td>{{ item.id }}</td>
              <td>{{ item.employeeId }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.role }}</td>
              <!-- Assuming 'role' contains the position -->
              <td>{{ item.checkIn }}</td>
              <td>{{ item.checkOut }}</td>
              <td>{{ item.workHours }}</td>
            </tr>
            <br />
          </template>
        </template>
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

.center {
  text-align: center;
}
</style>
