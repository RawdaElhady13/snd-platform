


const home = '/';
const about = '/about';
const orders = '/user/orders';
const userOrderOffers = '/user/orders/';
const userOrderDetails= '/user/orders/__order_id__/details'


const categories = '/services'
const category = '/services/'
const createOrder = '/services/__parent_id__/__child_id__/create'
const DirectRequest = '/services/__parent_id__/__child_id__/providers'
const introLogin = '/auth/intro'
const login = '/auth/login'
const logout = '/auth/logout'
const resetPassword = '/auth/forget-password'
const register = '/auth/register'

const notifications = '/notifications'
const notificationsOrder = '/notifications/order'

// const mainCategories = '/categories/main'
// const subCategories = '/categories/sub'




export default {
    home,
    about,
    orders,
    categories,
    category,
    introLogin,
    login,
    logout,
    resetPassword,
    register,
    userOrderOffers,
    notifications,
    createOrder,
    DirectRequest,
    userOrderDetails,
    notificationsOrder
    // mainCategories,
    // subCategories,
}