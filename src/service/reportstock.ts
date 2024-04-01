import type { Stock } from '@/types/Stock'
import http from './http'

function getStock(id: number) {
  return http.get(`/report-check-stock/${id}`)
}
function CheeckStockPerMonth() {
  return http.get('/report-check-stock/reportCheckStockPerMonth')
}

export default { getStock, CheeckStockPerMonth }
