import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import UserLayout from "../layout/user/UserLayout";
import AdminLayout from "../layout/admin/AdminLayout";

// Route Protection
import PublicRoute from "./PublicRoute";
import AdminRoute from "./AdminRoute";
import PermissionRoute from "./PermissionRoute";

// Auth Pages
import Login from "../pages/authpage/LoginPage";
import Register from "../pages/authpage/RegisterPage";

// User Pages
import Home from "../pages/user/Home";
import Shop from "../pages/user/Shop";
import ProductDetails from "../pages/user/ProductDetails";
import CartPage from "../pages/user/CartPage";
import Aboutus from "../pages/user/Aboutus";
import Contact from "../pages/user/Contact";
import WishlistPage from "../pages/user/wishlistPage";
import TermsPage from "../pages/user/TermsPage";
import PrivacyPolicy from "../pages/user/PrivacyPolicy";
import Blog from "../pages/user/Blog";
import Account from "../pages/user/Account";
import Profile from "../pages/user/Profile";
import ChangePassword from "../pages/user/ChangePassword";
import CheckoutPage from "../pages/user/CheckoutPage";
import OrderSuccessPage from "../pages/user/OrderSuccessPage";
import UserOrderPage from "../pages/user/UserOrderPage";


// Admin Pages
import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import SubAdmins from "../pages/admin/SubAdmins";
import Products from "../pages/admin/Products";
import AdminOrders from "../pages/admin/AdminOrders";
import Masters from "../pages/admin/Masters";
import Revenue from "../pages/admin/Revenue";
import Categories from "../pages/admin/Categories";
import Banners from "../pages/admin/Banners";
import AdminProfile from "../pages/admin/AdminProfile";
import About from "../pages/admin/About";

// Not Found
import NotFound from "../pages/notfound/NotFound";
import Transactions from "../pages/admin/Transactions";

const router = createBrowserRouter([

  // user routes
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "shop",
        element: <Shop />
      },
      {
        path: "products/:slug",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/order-success",
        element: <OrderSuccessPage />,
      },
      {
        path: "about",
        element: <Aboutus />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "wishlist",
        element: <WishlistPage />,
      },
      {
        path: "terms",
        element: <TermsPage />
      },
      {
        path: "privacy-policy",
        element: <PrivacyPolicy />
      },
      {
        path: "blog",
        element: <Blog />
      },
      {
        path: "account",
        element: <Account />,
        children: [
          { index: true, element: <Navigate to="profile" replace /> },
          { path: "profile", element: <Profile /> },
          // { path: "payments", element: <Payments /> },
          { path: "orders", element: <UserOrderPage /> },
          // { path: "coupons", element: <Coupons /> },
          // { path: "rewards", element: <Rewards /> },
          // { path: "wallet", element: <Wallet /> },
          // { path: "gifts", element: <GiftCards /> },
          { path: "change-password", element: <ChangePassword /> },
        ],
      }
    ],
  },

  // public rotes
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
        handle: {
          title: "Login",
        },
      },

      {
        path: "/register",
        element: <Register />,
        handle: {
          title: "Register",
        },
      },
    ],
  },

  // admin routes
  {
    element: <AdminRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="dashboard" replace />,
          },
          {
            element: <PermissionRoute permission="dashboard" />,
            children: [
              {
                path: "dashboard",
                element: <Dashboard />,
                handle: { title: "Dashboard" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="users" />,
            children: [
              {
                path: "users",
                element: <Users />,
                handle: { title: "Users Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="sub-admins" />,
            children: [
              {
                path: "sub-admins",
                element: <SubAdmins />,
                handle: { title: "Users Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="products" />,
            children: [
              {
                path: "products",
                element: <Products />,
                handle: { title: "Products Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="orders" />,
            children: [
              {
                path: "orders",
                element: <AdminOrders />,
                handle: { title: "Orders Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="revenue" />,
            children: [
              {
                path: "revenue",
                element: <Revenue />,
                handle: { title: "Revenue Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="transactions " />,
            children: [
              {
                path: "transactions",
                element: <Transactions />,
                handle: { title: "Revenue Management" },
              },
            ],
          },
          {
            element: <PermissionRoute permission="categories" />,
            children: [
              {
                path: "masters",
                element: <Masters />,
                children: [
                  {
                    index: true,
                    element: <Navigate to="categories" replace />,
                  },
                  {
                    path: "categories",
                    element: <Categories />,
                    handle: { title: "Masters" },
                  },
                ],
              },
            ],
          },
          {
            element: <PermissionRoute permission="banners" />,
            children: [
              {
                path: "banners",
                element: <Banners />,
                handle: { title: "Banner Management" },
              },
            ],
          },
          {
            path: "profile",
            element: <AdminProfile />,
            handle: { title: "Profile" },
          },
          {
            path: "about",
            element: <About />,
            handle: { title: "About" },
          },
        ],
      },
    ],
  },

  // 404 notfound 
  {
    path: "*",
    element: <NotFound />,
    handle: {
      title: "Page Not Found",
    },
  },
]);

export default router;