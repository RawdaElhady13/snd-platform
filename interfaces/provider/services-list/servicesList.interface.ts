export interface childServiceListResponse {
    data: ProviderChildService[]
    success: boolean
    meta: Meta
  }
  
  export interface ProviderChildService {
    id: number
    name: string
    description?: string
    icon_path: string
    featured: boolean
    is_target_price: boolean
    type: string
    service_provider_status: string
    banners: any[]
  }
  
  export interface Meta {
    message: any
  }