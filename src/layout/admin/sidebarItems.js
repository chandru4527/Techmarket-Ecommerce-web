import {
    MdDashboard, MdGroup, MdShoppingCart, MdPerson, MdCategory,
    MdSettings, MdInfoOutline, MdNotifications, MdViewCarousel,
    MdCurrencyRupee, MdInventory2,
} from "react-icons/md";

const MenuItems = [
    {
        label: "Dashboard",
        icon: MdDashboard,
        path: "/admin/dashboard",
    },
    {
        label: "User Management",
        icon: MdGroup,
        children: [
            {
                path: "/admin/users",
                label: "Users",
            },
            {
                path: "/admin/sub-admins",
                label: "Sub-Admins",
            },
        ]
    },
    {
        label: "Products",
        icon: MdInventory2,
        path: "/admin/products",
    },
    {
        label: "Orders",
        icon: MdShoppingCart,
        path: "/admin/orders",
    },
    {
        label: "Revenue Management",
        icon: MdCurrencyRupee,
        children: [
            { path: "/admin/revenue", label: "Overview" },
            { path: "/admin/transactions", label: "Transactions" },
            { path: "/admin/refunds", label: "Refunds" },
        ],
    },
    {
        label: "Masters",
        icon: MdCategory,
        path: "/admin/masters",
    },
    {
        label: "Banners",
        icon: MdViewCarousel,
        path: "/admin/banners",
    },
    {
        label: "Notifications",
        icon: MdNotifications,
        path: "/admin/notifications",
    },
    {
        label: "Settings",
        icon: MdSettings,
        path: "/admin/settings",
    },
    {
        label: "Profile",
        icon: MdPerson,
        path: "/admin/profile",
    },
    {
        label: "About",
        icon: MdInfoOutline,
        path: "/admin/about",
    },
];

export default MenuItems;