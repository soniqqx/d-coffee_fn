import type { Expense } from '@/types/Expense'
import http from './http'

function addExpense(expense: Expense) {
  return http.post('/expenses', expense)
}

function updateExpense(expense: Expense) {
  return http.patch(`/expenses/${expense.id}`, expense)
}

function delExpense(expense: Expense) {
  return http.delete(`/expenses/${expense.id}`)
}

function getExpense(id: number) {
  return http.get(`/expenses/${id}`)
}

function getExpenses() {
  return http.get(`/expenses`)
}

export default { addExpense, updateExpense, delExpense, getExpense, getExpenses }
