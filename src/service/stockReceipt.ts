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
export default { addStockReceipt, getStockReceipt, getStockReceipts }
