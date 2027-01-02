export interface StaffCall {
  id: string
  name: string
}

export interface StaffCallItem extends StaffCall {
  quantity: number
}
