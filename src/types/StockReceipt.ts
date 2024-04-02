import type { StockReceiptItem } from './StockReceiptItem'

type StockReceipt = {
  id: number
  receiptDate: Date
  totalPrice: number
  totalQuantity: number
  employeeName: string
  employeeId: number
  stockReceiptItems?: StockReceiptItem[]
}
export { type StockReceipt }
