

/*##########[ USER ]##########*/
const user_orders = '/user/orders';
const user_orderOffers = '/user/orders/';
const user_orderDetails= '/user/orders/__order_id__/details'
const user_createOrder = '/user/orders/create'
const user_orderDirectRequestProviders = '/services/providers'
const user_editOrder='/user/orders/__order_id__/details/edit'
const user_profile='/user/profile'
const user_addAddress='/user/profile/address'

export const UserRoutes = {
    orders: user_orders,
    orderOffers: user_orderOffers,
    orderDetails:  user_orderDetails,
    createOrder: user_createOrder,
    orderDirectRequestProviders: user_orderDirectRequestProviders,
    editOrder: user_editOrder,
    profile: user_profile,
    addAddress: user_addAddress,
}

/*##########[ PROVIDER ]##########*/
const provider_orders = '/provider/orders';
const provider_ordersType = '/provider/orders/__status__';
const provider_orderTypeDetails = '/provider/orders/__status__/__id__';
const provider_profile='/provider/profile'
const provider_addService='/provider/addService';
const provider_addTruck='/trucks/add';
const provider_truckDetails='/trucks/__id__'

export const ProviderRoutes = {
    orders: provider_orders,
    ordersType: provider_ordersType,
    orderTypeDetails: provider_orderTypeDetails,
    profile: provider_profile,
    addService:provider_addService,
    addTruck:provider_addTruck,
    truckDetails:provider_truckDetails
    
}

/*##########[ SHARED ]##########*/
const shared_home = '/';
const shared_about = '/about';
const shared_notifications = '/notifications'
const shared_notificationsOrder = '/notifications/order'
const shared_notificationBubble='/notifications/bubble'
const shared_categories = '/services'
const shared_category = '/services/'
const shared_tickets='/tickets'
const shared_addTicket='/tickets/add'
const shared_ticketDetails='/tickets/__ticket_id__'
const shared_login = '/auth/login'
const shared_resetPassword = '/auth/forget-password'
const shared_register = '/auth/register'
 
export const SharedRoutes = {
    home: shared_home,
    about: shared_about,
    notifications: shared_notifications,
    notificationsOrder: shared_notificationsOrder,
    notificationBubble: shared_notificationBubble,
    services: shared_categories,
    service: shared_category,
    tickets: shared_tickets,
    createTicket: shared_addTicket,
    ticketDetails: shared_ticketDetails,
    login: shared_login,
    register: shared_register,
    resetPassword: shared_resetPassword,
}