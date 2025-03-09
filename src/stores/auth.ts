import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/types/User'
import { useMessageStore } from './massage'
import { useRouter } from 'vue-router'
import { useLoadingStore } from './loading'
import type { Member } from '@/types/Member'

export const useAuthStore = defineStore('auth', () => {
  const messageStore = useMessageStore()
  const router = useRouter()
  const loadingStore = useLoadingStore()

  const login = async function (email: string, password: string) {
    loadingStore.doLoad()

    try {
      // **ปิดระบบ Login ชั่วคราว**
      console.log('Bypassing login...')

      // จำลองข้อมูลผู้ใช้
      const mockUser = {
        email: email,
        name: 'Test User',
      }

      // บันทึกข้อมูลเข้า Local Storage
      localStorage.setItem('user', JSON.stringify(mockUser))
      localStorage.setItem('access_token', 'dummy_token')

      messageStore.showMessage('Login success (Bypassed)')
      router.push('/')
    } catch (e: any) {
      console.log(e.message)
      messageStore.showMessage(e.message)
    }

    loadingStore.finish()
  }

  const logout = function () {
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
    router.push('/login')
  }

  function getCurrentUser(): User | null {
    const strUser = localStorage.getItem('user')
    if (strUser === null) return null
    return JSON.parse(strUser)
  }

  function getCurrentMember(): Member | null {
    const strMember = localStorage.getItem('member')
    console.log(strMember)
    if (strMember === null) return null
    return JSON.parse(strMember)
  }

  function getToken(): string | null {
    const strToken = localStorage.getItem('access_token')
    if (strToken === null) return null
    return strToken // ไม่ต้อง JSON.parse() เพราะมันเป็น string อยู่แล้ว
  }

  return { getCurrentMember, getCurrentUser, login, getToken, logout }
})
