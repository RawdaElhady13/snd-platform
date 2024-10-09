export interface TruckResponseList {
    data: Truck[]
    success: boolean
    meta: Meta
  }
  
  export interface Truck {
    id: number
    name: string
    type: string
    is_required: boolean
    appearance_in_orders: boolean
    values: any[]
    placeholder: string
  }
  
  export interface Meta {
    message: any
  }
  