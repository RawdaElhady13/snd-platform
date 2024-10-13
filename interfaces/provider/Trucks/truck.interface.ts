export interface TruckResponseList {
    data: TruckOption[]
    success: boolean
    meta: Meta
  }
  
  export interface TruckOption {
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
  