import http from './http'
import { type SalaryReport } from '@/types/SalaryReport'
import salary from './salary'

function getSalaryReportperMonth(sale: SalaryReport) {
    return http.post(`/salary-report/reportSalaryPerMonth`, { year: sale.year })
}

// function getEmp(idemp: number) {
//     return http.post(`/salary-report/reportEmployee`, { employee_Id: idemp })
// }

export default { getSalaryReportperMonth }
