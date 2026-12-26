const Endpoints = {
    // Auth
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    GOOGLE_LOGIN: "/auth/google-login",
    LOGOUT: "/auth/logout",
    REFRESH_TOKEN: "/auth/refresh-token",
    GET_ME: "/auth/me",

    // Media
    UPLOAD_IMAGE: "/media/upload",
    UPLOAD_MULTIPLE_IMAGES: "/media/upload-multiple",

    // Admin
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    SUB_ADMINS: "/admin/sub-admins",
    PRODUCTS_ADMIN: "/admin/products",
    ORDERS_ADMIN: "/admin/orders",
    ADMIN_REVENUE: "/admin/revenue",
    ADMIN_TRANSACTIONS: "/admin/transactions",
    CATEGORIES_ADMIN: "/admin/categories",
    BANNERS_ADMIN: '/admin/banners',

    PROFILE_ADMIN: "/admin/profile",
    CHANGE_PASSWORD_ADMIN: "/admin/change-password",


    // User
    PROFILE: "/user/profile",
    CHANGE_PASSWORD: "/user/change-password",

    BANNERS: "/user/banners",

    PRODUCTS: "/user/products",
    PRODUCTS_SLUG: (slug) => `/user/products/${slug}`,
    BRANDS: "/user/brands",
    CATEGORIES: "/user/categories",

    CART: "/user/cart",

    // Orders
    CREATE_ORDER: "/user/orders/create",
    VERIFY_PAYMENT: "/user/orders/verify",

    ORDERS: "/user/orders",
    ORDER_ID: (id) => `/user/orders/${id}`,

    WISHLIST: "/user/wishlist",

};

export default Endpoints;