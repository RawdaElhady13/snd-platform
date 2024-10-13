export interface TruckDetailsList {
  data: TruckDetails[]
  success: boolean
  meta: Meta
}

export interface TruckDetails {
  id: number
  uid: any
  status: string
  service: Service
  options: truckDetailsOption[]
  created_at: string
}

export interface truckDetailsOption {
  id: number
  name: string
  type: string
  native_value: string
  values: any[]
}
export interface Service {
  id: number
  name: string
  description: any
  icon_path: string
  featured: boolean
  type: string
  is_target_price: boolean
  appear_items_images: boolean
  appear_invoices_images: boolean
  required_invoices_images: boolean
  required_items_images: boolean
  banners: any[]
}


export interface Meta {
  message: any
}
