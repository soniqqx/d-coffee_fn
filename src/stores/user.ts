import { useLoadingStore } from './loading'
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import userService from '@/service/user'
import type { User } from '@/types/User'
import { useMessageStore } from './massage'

export const useUserStore = defineStore('user', () => {
  const loadingStore = useLoadingStore()
  const messageStore = useMessageStore()
  const users = ref<User[]>([])
  const initialUser: User & { files: File[] } = {
    id: 0,
    email: '',
    password: '',
    fullName: '',
    gender: 'Male',
    roles: [{ id: 1, name: 'Employee' }],
    image: 'noimage.png',
    files: [],
    bankAcc: '',
    timework: 0,
    tel: '',
    branch: {
      id: 0,
      name: '',
      address: '',
      email: '',
      tel: '',
      openDate: ''
    }
  }
  const editedUser = ref<User & { files: File[] }>(JSON.parse(JSON.stringify(initialUser)))

  async function getUser(id: number) {
    try {
      loadingStore.doLoad()
      const res = await userService.getUser(id)
      editedUser.value = res.data
      loadingStore.finish()
    } catch (e) {
      loadingStore.finish()
    }
  }
  async function getUsers() {
    loadingStore.doLoad()
    const res = await userService.getUsers()
    console.log(res)
    users.value = res.data
    loadingStore.finish()
  }
  async function saveUser() {
    try {
      loadingStore.doLoad()
      const user = editedUser.value
      if (!user.id) {
        // Add new
        console.log('Post ' + JSON.stringify(user))
        const res = await userService.addUser(user)
      } else {
        // Update
        console.log('Patch ' + JSON.stringify(user))
        const res = await userService.updateUser(user)
      }

      await getUsers()
      loadingStore.finish()
    } catch (e: any) {
      messageStore.showMessage(e.message)
      loadingStore.finish()
    }
  }
  async function deleteUser() {
    loadingStore.doLoad()
    const user = editedUser.value
    const res = await userService.delUser(user)

    await getUsers()
    loadingStore.finish()
  }

  function clearForm() {
    editedUser.value = JSON.parse(JSON.stringify(initialUser))
  }
  return { users, getUsers, saveUser, deleteUser, editedUser, getUser, clearForm }
})
