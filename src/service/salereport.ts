import http from './http'
import { type SaleReport } from '@/types/SaleReport'

function getSaleReportperDay(sale: SaleReport) {
  return http.post(`/salereport/reportSaleperDay`, { month: sale.month, year: sale.year })
}

function getSaleReportperMonth(sale: SaleReport) {
  return http.post(`/salereport/reportSaleperMonth`, { year: sale.year })
}

function getSaleReportperYear() {
  return http.post(`/salereport/reportSaleperYear`)
}

export default { getSaleReportperDay, getSaleReportperMonth, getSaleReportperYear }
