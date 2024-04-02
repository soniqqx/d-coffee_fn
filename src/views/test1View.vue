type CheckWorkHour = {
id: number
employeeId: number
name: string
password: string
// role: Role
timein: Date | string
timeout: Date | string
timework: number | string
status: status
}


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
// role: user.role,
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

// Update user data in items.value
// Update user data in items.value using employeeId
const index = items.value.findIndex(item => item.employeeId === user.employeeId)
if (index !== -1) {
items.value[index] = user
} else {
console.error('User not found in items.value')
}

} catch (error) {
console.error('Error while saving check-out data:', error)
}


} else {
alert('Invalid name or password')
}

checkOutDialog.value = false
}