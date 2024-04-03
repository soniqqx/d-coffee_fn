import type { StockReceipt } from '@/types/StockReceipt'
import type { StockReceiptItem } from '@/types/StockReceiptItem'
import http from './http'

type StockReceiptDto = {
  stockReceiptItems: {
    stockId: number
    quantity: number
    price: number
  }[]
}

function getStockReceipt(id: number) {
  return http.get(`stock-receipt/${id}`)
}
function getStockReceipts() {
  return http.get(`stock-receipt`)
}
function addStockReceipt(stockReceipt: StockReceipt, stockReceiptItem: StockReceiptItem[]) {
  const stockReceiptDto: StockReceiptDto = {
    stockReceiptItems: []
  }
  stockReceiptDto.stockReceiptItems = stockReceiptItem.map((item) => ({
    stockId: item.stockId,
    quantity: item.quantity,
    price: item.price
  }))
  return http.post('stock-receipt', stockReceiptDto)
}
type checkDate = {
  month?: string
  year?: string
}
function extractDayAndMonth(date: Date): { year: string; month: string } {
  const year = new Date(date).toLocaleDateString('en-GB', { year: 'numeric' })
  const month = new Date(date).toLocaleDateString('en-GB', { month: '2-digit' })
  return { year, month }
}
async function CheckAvg(stockReceipt: StockReceipt) {
  const checkDate: checkDate = {
    month: '',
    year: ''
  }
  checkDate.month = extractDayAndMonth(stockReceipt.receiptDate).month
  checkDate.year = extractDayAndMonth(stockReceipt.receiptDate).year
  console.log(checkDate.month)
  return await http.get(`/stock-receipt/CheckAvg/${checkDate.month}/${checkDate.year}`)
}
function ShowAvg() {
  return http.get(`/stock-receipt/ShowAvg`)
}
export default { addStockReceipt, getStockReceipt, getStockReceipts, CheckAvg ,ShowAvg}
