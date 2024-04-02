import employee from './employee'
import http from './http'
import { type Salary } from '@/types/Salary'

function addSalary(salary: Salary) {
  // formData.append('employee_Name', salary.employee.fullName)
  // formData.append('employee_Id', `${salary.employee.id}`)
  // console.log(salary.employee.id)
  // console.log(salary.employee.fullName)
  // console.log(salary.employee.bankAcc)
  // formData.append('employee_BankAcc', salary.employee.bankAcc)
  // formData.append('baseSalary', `${salary.baseSalary}`)
  // formData.append('increaseSalary', `${salary.increaseSalary}`)
  // formData.append('salaryReduc', `${salary.salaryReduc}`)
  // formData.append('netSalary', `${salary.netSalary}`)
  // formData.append('employee', JSON.stringify(salary.employee))
  // console.log(JSON.stringify(salary.employee))
  // formData.append('payDate', salary.payDate.toISOString());
  return http.post('/salarys', salary) // แก้ไขตรงนี้เปลี่ยน salary เป็น formData
}

function updateSalary(salary: Salary) {
  return http.patch(`/salarys/${salary.id}`) // แก้ไขตรงนี้เปลี่ยน salary เป็น formData
    console.log('call addSalary from service')
    console.log(salary)
    return http.post('/salarys', salary)
}

function delSalary(salary: Salary) {
  return http.delete(`/salarys/${salary.id}`)
}

function getSalary(id: number) {
  return http.get(`/salarys/${id}`)
}

function getSalarys() {
  return http.get('/salarys')
}

function getSalaryByEmpId(empId: number) {
  return http.get('/salarys/empId/' + empId)
}

export default { addSalary, updateSalary, delSalary, getSalary, getSalarys, getSalaryByEmpId }
