

export type UserType = 'user' | 'provider';

export interface UserSchema {
    id: number
    name: string
    phone_number: string | null;
    country_code: string
    email: string
    is_active: boolean
    complete_data: boolean
    avatar_path: string | null;
    has_city: boolean;
}

export interface SNDUser {
    id: number
    name: string
    phone_number: string | null;
    country_code: string
    email: string
    is_active: boolean
    complete_data: boolean
    avatar_path: string | null;
    city: City | null;
    verification_cards: SNDUserVerficationCards | null;
}
export interface SNDProvider {
    id: number
    name: string
    phone_number: string
    full_phone_number: string
    avatar_path: string
    business_type: string
    company_name: any
    avg_rate: number
    lat: string
    lng: string
    recieve_orders: boolean
    appear_in_direct_orders: boolean
    joined_at: string
    services: SNDProviderService[]
    cities: SNDProviderCity[]
    Truck: any
    email: string
    is_active: boolean
    complete_data: boolean
    f_name: any
    l_name: any
    account_name: any
    account_number: any
    bank_name: any
    iban_number: any
    account_type: any
    country_code: string
    documents: Document[]
    verifications: SNDProviderVerification[];
}
export interface SNDProviderVerification {
    verification: SNDProviderVerification2
    native_value: string
    note: string
    status: string
}
export interface SNDProviderVerification2 {
    id: number
    name: string
    placeholder: string
    type: string
    order: number
    is_required: boolean
}
export interface Document {
    document: {
        id: number
        name: string
        placeholder: string
        type: string
        order: number
        is_required: boolean
    }
    native_value: string
}
export interface SNDUserVerficationCards {
    card_id_front: string
    card_id_back: string
    status: string
}

export interface City {
    id: number
    order: number
    name: string
    lat: string
    lng: string
    is_active_user: boolean
}


export interface SNDProvider {
    id: number
    name: string
    phone_number: string
    full_phone_number: string
    avatar_path: string
    business_type: string
    company_name: any
    avg_rate: number
    lat: string
    lng: string
    recieve_orders: boolean
    appear_in_direct_orders: boolean
    joined_at: string
    services: SNDProviderService[]
    cities: SNDProviderCity[]
    Truck: any
    email: string
    is_active: boolean
    complete_data: boolean
    f_name: any
    l_name: any
    account_name: any
    account_number: any
    bank_name: any
    iban_number: any
    account_type: any
    country_code: string
    documents: any[]
}

export interface SNDProviderService {
    id: number
    name: string
    description?: string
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

export interface SNDProviderCity {
    id: number
    order: number
    name: string
    lat: any
    lng: any
    country_name: string
    country_id: number
    is_active_user: boolean
}
