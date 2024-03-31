import type { Role } from './Role'
type Gender = 'male' | 'female' | 'others'
type User = {
  id: number
  email: string
  password: string
  fullName: string
  image: string
  gender: Gender // Male, Female, Others
  roles: Role[] // admin, user
  bankAcc: string
  timework: number
  tel: string
}

export type { Gender, User }
