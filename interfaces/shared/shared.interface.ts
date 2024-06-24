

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

export interface Meta {
    message: any
}
