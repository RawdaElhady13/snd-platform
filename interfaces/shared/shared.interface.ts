

export interface Country {
    id: number
    name: string
    slug: string
    country_code: string
    cities: City[]
}

export interface City {
    id: number
    order: number
    name: string
    lat?: string
    lng?: string
    is_active_user: boolean
}


export interface MapAddress {
    title: string;
    lat: number;
    lng: number;
}

export interface StatisticsResponse {
    data: Statistics
    success: boolean
}

export interface Statistics {
    users_count: number
    providers_count: number
    orders_count: number
    [key: string]: number;
}