
  
  export interface Parent {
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
    children: Children[]
    banners: Banner[]
  }
  
  export interface Children {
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
  
  export interface Banner {
    id: number
    name: string
    image_path: string
    action: string
    action_path: string
    service: number
    location: string
    start_from: string
    end_at: string
    show_in_form: boolean
  }
  
  export interface Meta {
    message: any
  }
  