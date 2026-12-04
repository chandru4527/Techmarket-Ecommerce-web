import {
    MdDashboard, MdGroup, MdShoppingCart, MdPerson, MdCategory, MdInfoOutline, MdNotifications,
    MdViewCarousel, MdCurrencyRupee, MdInventory2,
} from "react-icons/md";

// menu items for admin sidebar
const MenuItems = [
    {
        label: "Dashboard",
        icon: MdDashboard,
        path: "/admin/dashboard",
        permission: "dashboard",
    },
    {
        label: "User Management",
        icon: MdGroup,
        children: [
            {
                path: "/admin/users",
                label: "Users",
                permission: "users",
            },
            {
                path: "/admin/sub-admins",
                label: "Sub-Admins",
                permission: "sub-admins",
            },
        ],
    },
    {
        label: "Products",
        icon: MdInventory2,
        path: "/admin/products",
        permission: "products",
    },
    {
        label: "Orders",
        icon: MdShoppingCart,
        path: "/admin/orders",
        permission: "orders",
    },
    {
        label: "Revenue Management",
        icon: MdCurrencyRupee,
        children: [
            {
                path: "/admin/revenue",
                label: "Overview",
                permission: "revenue",
            },
            {
                path: "/admin/transactions",
                label: "Transactions",
                permission: "transactions",
            },
            {
                path: "/admin/refunds",
                label: "Refunds",
                permission: "refunds",
            },
        ],
    },
    {
        label: "Masters",
        icon: MdCategory,
        path: "/admin/masters",
        permission: "categories",
    },
    {
        label: "Banners",
        icon: MdViewCarousel,
        path: "/admin/banners",
        permission: "banners",
    },
    {
        label: "Notifications",
        icon: MdNotifications,
        path: "/admin/notifications",
        permission: "notifications",
    },
    {
        label: "Profile",
        icon: MdPerson,
        path: "/admin/profile",
        alwaysVisible: true,
    },
    {
        label: "About",
        icon: MdInfoOutline,
        path: "/admin/about",
        alwaysVisible: true,
    },
];

export default MenuItems;