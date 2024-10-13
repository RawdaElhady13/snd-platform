export interface StatisticsServicesResponse {
    data: StatisticsServices
    success: boolean
  }
  
  export interface StatisticsServices {
    service_orders: ServiceOrder[]
    services: Services
  }

  export interface ServiceOrder {
    name: string
    count: number
  }
  
  export interface Services {
    list: List[]
    total_services_count: number
  }
  
  export interface List {
    id: number
    name: string
    count: number
  }
  
  










  

  
