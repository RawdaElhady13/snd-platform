export interface StatisticsServicesResponse {
    data: StatisticsServices
    success: boolean
  }
  
  export interface StatisticsServices {
    orders: Orders
    services: Service[]
  }

  
  export interface Orders {
    "الطلبات المكتملة": number
    "الطلبات  المجدوله": number
    "الطلبات الملغاة": number
    "الطلبات المعلقه ": number
    "الطلبات المرفوضه": number
    "الطلبات الجاريه الان": number
  }
  
  export interface Service {
    name: string
    count: number
  }
  