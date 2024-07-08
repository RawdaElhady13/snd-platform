export interface orderBidsResponse{
    data: orderBids[]
    links: Links
    meta: Meta
    success: boolean
}

export interface orderBids {
    id: number
    price: string
    note: any
    created_at: string
    provider: Provider
    order: Order
    status: string
}

export interface Provider {
    id: number
    name: string
    phone_number: string
    full_phone_number: string
    avatar_path: string
    business_type: string
    company_name: string
    avg_rate: number
    lat: any
    lng: any
    recieve_orders: boolean
    appear_in_direct_orders: boolean
    joined_at: string
    services: Service[]
    cities: City[]
    Truck?: Truck
}

export interface Service {
    id: number
    name: string
    description?: string
    icon_path: string
    featured: boolean
    type: string
    banners: any[]
}

export interface City {
    id: number
    order: number
    name: string
    lat: string
    lng: string
    is_active_user: boolean
}

export interface Truck {
    id: number
    type: string
    brand: string
    model: string
    size: string
    accessories: string
    provider: string
}

export interface Order {
    id: number
    uid: string
    status: string
    rate: boolean
    rate_user: boolean
    target_price: any
    service: Service2
    options: Option[]
    invoice_path: any
    created_at: string
    bids_count: number
    current_provider_lng: any
    current_provider_lat: any
    distance_order: any
    distance_from_to: any
    invoice_images: any[]
    item_images: any[]
    accepted_price: any
    type: string
    provider: any
}

export interface Service2 {
    id: number
    name: string
    description: any
    icon_path: string
    featured: boolean
    type: string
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
    quantity: any
}

export interface Links {
    first: string
    last: string
    prev: any
    next: any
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
