import type { Provider } from "~/interfaces/user/orders/order.interface"

export interface ProviderOrderResponse {
    data: Provider[]
    links: Links
    meta: Meta
    success: boolean
  }
  
  export interface ProviderOrder {
    id: number
    uid: string
    status: string
    rate: boolean
    rate_user: boolean
    target_price?: string
    currency?: Currency
    service: Service
    options: Option[]
    invoice_path?: string
    created_at: string
    bids_count: number
    current_provider_lng?: string
    current_provider_lat?: string
    distance_order?: string
    distance_from_to?: string
    invoice_images: InvoiceImage[]
    item_images: ItemImage[]
    accepted_price?: string
    accepted_currency?: AcceptedCurrency
    type: string
    user: User
    provider_bid_id: any
    provider_bid_price: any
    provider_bid_currency: any
  }
  
  export interface Currency {
    id: number
    name: string
    slug: string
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
  
  export interface Option {
    id: number
    name: string
    type: string
    native_value: any
    values: Value[]
  }
  
  export interface Value {
    id: number
    name: string
    quantity?: number
  }
  
  export interface InvoiceImage {
    id: number
    invoice_image: string
  }
  
  export interface ItemImage {
    id: number
    item_image: string
  }
  
  export interface AcceptedCurrency {
    id: number
    name: string
    slug: string
  }
  
  export interface User {
    id: number
    name: string
    phone_number: string
    avatar_path?: string
    country_code: string
    avg_rate: number
    verify: boolean
  }
  
  export interface Links {
    first: string
    last: string
    prev: any
    next: string
  }
  
  export interface Meta {
    current_page: number
    from: number
    last_page: number
    links: Link[]
    path: string
    per_page: number
    to: number
    total: number
    message: any
  }
  
  export interface Link {
    url?: string
    label: string
    active: boolean
  }
  