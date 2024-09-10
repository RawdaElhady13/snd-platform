

/*##########[ USER ]##########*/
const user_orders = '/user/orders';
const user_orderOffers = '/user/orders/';
const user_orderDetails= '/user/orders/__order_id__/details'
const user_createOrder = '/user/orders/create'
const user_orderDirectRequestProviders = '/services/providers'
const user_login = '/user/auth/login'
const user_resetPassword = '/user/auth/forget-password'
const user_register = '/user/auth/register'
const user_profile='/user/auth/profile'
const user_addAddress='/user/auth/profile/address'
const user_editOrder='/user/orders/__order_id__/details/edit'

export const UserRoutes = {
    orders: user_orders,
    orderOffers: user_orderOffers,
    orderDetails:  user_orderDetails,
    createOrder: user_createOrder,
    orderDirectRequestProviders: user_orderDirectRequestProviders,
    editOrder: user_editOrder,
    login: user_login,
    register: user_register,
    resetPassword: user_resetPassword,
    profile: user_profile,
    addAddress: user_addAddress,
}

/*##########[ PROVIDER ]##########*/
const provider_orders = '/provider/orders';
const provider_ordersType = '/provider/orders/__status__';
const provider_orderTypeDetails = '/provider/orders/__type__/__id__';
const provider_login = '/provider/auth/login'
const provider_resetPassword = '/provider/auth/forget-password'
const provider_register = '/provider/auth/register'
const provider_profile='/provider/auth/profile'
export const ProviderRoutes = {
    orders: provider_orders,
    ordersType: provider_ordersType,
    orderTypeDetails: provider_orderTypeDetails,
    login: provider_login,
    register: provider_register,
    resetPassword: provider_resetPassword,
    profile: provider_profile,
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
    ticketDetails: shared_ticketDetails
}