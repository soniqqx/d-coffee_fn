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
function clearDate(checkDate: checkDate): void {
  checkDate.month = ''
  checkDate.year = ''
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

async function showStockExpenseReportPermonth(stockReceipt: StockReceipt) {
  const checkDate: checkDate = {
    month: '',
    year: ''
  }
  const extractedDate = extractDayAndMonth(stockReceipt.receiptDate)
  checkDate.month = extractedDate.month
  checkDate.year = extractedDate.year
  console.log(checkDate.month)
  console.log(checkDate.year)
  const data = await http.get(
    `/report-stock-receipt/show-stock-expense-report-per-month/${checkDate.month}/${checkDate.year}`
  )
  clearDate(checkDate)
  return data
}
async function showStockExpenseReportPerYear(stockReceipt: StockReceipt) {
  const checkDate: checkDate = {
    month: '',
    year: ''
  }
  const extractedDate = extractDayAndMonth(stockReceipt.receiptDate)
  checkDate.month = extractedDate.month
  checkDate.year = extractedDate.year
  console.log(checkDate.month)
  console.log(checkDate.year)
  const data = await http.get(
    `/report-stock-receipt/show-stock-total-price-per-year/${checkDate.year}`
  )
  clearDate(checkDate)
  return data
}
async function showStockUsedReportPerMonth(stockReceipt: StockReceipt) {
  const checkDate: checkDate = {
    month: '',
    year: ''
  }
  const extractedDate = extractDayAndMonth(stockReceipt.receiptDate)
  checkDate.month = extractedDate.month
  checkDate.year = extractedDate.year
  console.log(checkDate.month)
  console.log(checkDate.year)
  const data = await http.get(
    `/report-check-stock/show-used-stock-per-month/${checkDate.month}/${checkDate.year}`
  )
  clearDate(checkDate)
  return data
}

export default {
  addStockReceipt,
  getStockReceipt,
  getStockReceipts,
  CheckAvg,
  ShowAvg,
  showStockExpenseReportPermonth,
  showStockExpenseReportPerYear,
  showStockUsedReportPerMonth
}
