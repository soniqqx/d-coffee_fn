import { defineStore } from 'pinia'
import { useLoadingStore } from './loading'
import { ref, watch } from 'vue'
import { useAuthStore } from './auth'
import type { Stock } from '@/types/Stock'
import type { CheckStockItem } from '@/types/CheckStockItem'
import type { CheckStock } from '@/types/CheckStock'
import ReportStockService from '@/service/reportstock'

export const useReportStockStore = defineStore('report-check-stock', () => {
  const loadingStore = useLoadingStore()
  const checkStockItems = ref<CheckStockItem[]>([])
  const checkStocks = ref<CheckStock>()
  const checkStocksData = ref<CheckStock[]>([])
  
 
  async function CheeckStockPerMonth() {
    try {
      loadingStore.doLoad()
      const res = await ReportStockService.CheeckStockPerMonth()
      //   console.log(res)
      checkStocks.value = res.data
      checkStocksData.value = res.data
      loadingStore.finish()
    } catch {
      loadingStore.finish()
    }
  }
  return {
    checkStockItems,
    checkStocks,
    checkStocksData,
    CheeckStockPerMonth,
  }
})
