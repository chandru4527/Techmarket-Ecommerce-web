import React from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
    MdPerson, MdPayment, MdShoppingBag, MdShoppingCart, MdFavorite, MdLocalOffer, MdStars, MdAccountBalanceWallet,
    MdCardGiftcard, MdCheckCircle, MdKeyboardArrowRight, MdLogout, MdPersonOff, MdDashboard, MdEmail, MdVerified,
} from "react-icons/md";

// components
import Avatar from "../../components/Avatar";
import Button from "../../components/Button";
import Badge from "../../components/Badge";
import Container from "../../components/Container";
import EmptyState from "../../components/EmptyState";

// hooks
import { useCurrentUser, useLogout } from "../../hooks/useAuth";

// modals
import Confirmation from "../../modals/Confirmation";

// utils
import toastify from "../../utils/toastify";

// store
import useModalStore from "../../store/useModalStore";

const menuItems = [
    { id: "profile", label: "My Profile", icon: MdPerson, path: "/account/profile" },
    { id: "orders", label: "My Orders", icon: MdShoppingBag, path: "/account/orders" },
    { id: "cart", label: "My Cart", icon: MdShoppingCart, path: "/cart" },
    { id: "favorites", label: "My Favorites", icon: MdFavorite, path: "/wishlist" },
    // { id: "payments", label: "Payments", icon: MdPayment, path: "/account/payments" },
    // { id: "coupons", label: "Coupons", icon: MdLocalOffer, path: "/account/coupons" },
    // { id: "rewards", label: "Rewards", icon: MdStars, path: "/account/rewards" },
    // { id: "wallet", label: "Wallet", icon: MdAccountBalanceWallet, path: "/account/wallet" },
    // { id: "gifts", label: "Gift Cards", icon: MdCardGiftcard, path: "/account/gifts" },
];

const Account = () => {

    const { pathname } = useLocation();
    const navigate = useNavigate();

    const { openModal, closeModal, setActionLoading } = useModalStore();

    const { data: user, isLoading, isError } = useCurrentUser();
    const { mutate: logout, isPending: isLoggingOut } = useLogout();

    const activeItem = menuItems.find((item) =>
        pathname === item.path || pathname.startsWith(`${item.path}/`)) || menuItems[0];

    // Profile Skeleton
    const ProfileSkeleton = () => (
        <Container className="p-0 shadow-none">
            <div className="grid min-w-0 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
                    <div className="animate-pulse bg-gray-100 p-7">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-full bg-gray-300" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-24 rounded bg-gray-300" />
                                <div className="h-4 w-32 rounded bg-gray-300" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3 p-4">
                        <div className="mb-5 h-3 w-28 animate-pulse rounded bg-gray-200" />

                        <div className="flex gap-2 overflow-hidden lg:flex-col">
                            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                                <div
                                    key={item}
                                    className="flex shrink-0 items-center gap-3 rounded-xl p-3 lg:w-full"
                                >
                                    <div className="h-5 w-5 animate-pulse rounded bg-gray-200" />
                                    <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                <main className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white">
                    <div className="border-b border-gray-100 p-5">
                        <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
                        <div className="mt-4 h-7 w-40 animate-pulse rounded bg-gray-200" />
                    </div>

                    <div className="space-y-5 p-5">
                        <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
                        <div className="grid gap-5 sm:grid-cols-2">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="h-24 animate-pulse rounded-xl bg-gray-100"
                                />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </Container>
    );

    if (isLoading) return <ProfileSkeleton />;

    if (isError || !user) {
        return (
            <EmptyState
                icon={MdPersonOff}
                title={isError ? "Unable to Load Account" : "Account Not Found"}
                description={
                    isError
                        ? "Something went wrong while loading your account. Please try again."
                        : "We couldn't find your account information."
                }
                variant="minimal"
                size="lg"
                className="min-h-100"
            />
        );
    }

    // Logout
    const handleLogout = () => {
        openModal({
            title: "Logout",
            icon: MdLogout,
            content: (
                <Confirmation
                    icon={MdLogout}
                    variant="danger"
                    title="Logout Account"
                    message="Are you sure you want to logout from your account?"
                />
            ),
            size: "md",
            action: {
                label: "Logout",
                variant: "danger",
                loading: isLoggingOut,
                loadingText: "Logging Out...",
                onClick: () => {
                    setActionLoading(true);

                    logout(undefined, {
                        onSuccess: () => {
                            closeModal();
                            toastify.success("Logged out successfully!");
                            navigate("/", { replace: true });
                        },
                        onError: (error) => {
                            setActionLoading(false);
                            toastify.error(
                                error?.message || "Failed to logout. Please try again."
                            );
                        },
                    });
                },
            },
        });
    };

    // Navigation
    const AccountNavigation = ({ mobile = false }) => (
        <nav
            className={
                mobile
                    ? "flex gap-2 overflow-x-auto scrollbar-none pb-1"
                    : "flex flex-col gap-1"
            }
        >
            {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `group relative flex shrink-0 items-center gap-3 rounded-md text-sm font-semibold transition-all duration-200 ${mobile
                                ? `px-4 py-3 ${isActive
                                    ? " text-blue-600"
                                    : "text-gray-600 hover:bg-blue-50 hover:text-[#015BFA]"
                                }`
                                : `px-4 py-3 ${isActive
                                    ? "bg-blue-50 text-[#015BFA]"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-[#015BFA]"
                                }`
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {!mobile && isActive && (
                                    <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#015BFA]" />
                                )}

                                <Icon
                                    size={20}
                                    className={`shrink-0 transition-transform duration-200 ${!mobile && "group-hover:scale-110"
                                        }`}
                                />

                                <span className="whitespace-nowrap">
                                    {item.label}
                                </span>

                                {!mobile && (
                                    <MdKeyboardArrowRight
                                        size={20}
                                        className={`ml-auto ${isActive
                                            ? "text-[#015BFA]"
                                            : "text-gray-300"
                                            }`}
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                );
            })}
        </nav>
    );

    return (
        <Container className="p-0 shadow-none">
            <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">

                {/* Sidebar */}
                <aside className="min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">

                    {/* Profile Header */}
                    <div className="relative overflow-hidden bg-linear-to-br from-[#061336] via-[#092b70] to-[#015BFA] p-5 text-white">

                        {/* Decorative circles */}
                        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border-25 border-white/5" />
                        <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[#00D9D9]/10 blur-2xl" />

                        <div className="relative">
                            <div className="flex items-center gap-4">
                                <Avatar
                                    src={user?.profileImage || ""}
                                    name={user?.name || "User"}
                                    ring
                                />

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium text-blue-100">
                                        Welcome back!
                                    </p>

                                    <h2 className="mt-1 truncate text-base font-bold sm:text-lg">
                                        {user?.name || "User"}
                                    </h2>

                                    <div className="mt-1 flex items-center gap-1.5 text-xs text-blue-100">
                                        <MdVerified size={14} />
                                        <span>TechMarket Member</span>
                                    </div>
                                </div>
                            </div>

                            {/* <div className="mt-5 flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-sm">
                                <MdEmail size={17} className="shrink-0 text-blue-200" />
                                <span className="truncate text-xs text-white/90">
                                    {user?.email || "No email available"}
                                </span>
                            </div> */}
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden p-4 lg:block">
                        <div className="mb-4 flex items-center justify-between px-2">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                My Account
                            </p>
                        </div>

                        <AccountNavigation />

                        {/* Account Status */}
                        <div className="mt-5 rounded-md border border-gray-100 bg-gray-50 p-4">
                            <div className="flex items-center gap-2">
                                <span
                                    className={`h-2 w-2 rounded-full ${user?.isActive ? "bg-green-500" : "bg-red-500"
                                        }`}
                                />

                                <span className="text-xs font-semibold text-gray-700">
                                    {user?.isActive ? "Account Active" : "Account Inactive"}
                                </span>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-gray-400">
                                Manage your personal information and shopping activities.
                            </p>
                        </div>

                        {/* Logout */}
                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <Button
                                type="button"
                                variant="transparent"
                                text="Logout"
                                icon={MdLogout}
                                loadingText="Logging out..."
                                loading={isLoggingOut}
                                onClick={handleLogout}
                                className="mt-4 w-full bg-linear-to-r from-red-500 via-red-700 to-red-900 text-white shadow-md transition-all duration-300 hover:shadow-lg"
                            />
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="min-w-0">

                    {/* Mobile Navigation */}
                    <div className="mb-5 rounded-md border border-gray-100 bg-white p-3 shadow-sm lg:hidden">
                        <div className="mb-3 flex items-center justify-between px-1">
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                Account Menu
                            </p>

                            <Badge
                                className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${user?.isActive
                                    ? "bg-green-50 text-green-600"
                                    : "bg-red-50 text-red-600"
                                    }`}
                            >
                                {user?.isActive ? "Active" : "Inactive"}
                            </Badge>
                        </div>

                        <AccountNavigation mobile />

                        <div className="mt-3 border-t border-gray-100 pt-3">
                            <Button
                                type="button"
                                variant="transparent"
                                text="Logout"
                                icon={MdLogout}
                                loadingText="Logging out..."
                                loading={isLoggingOut}
                                onClick={handleLogout}
                                className="mt-4 w-full bg-linear-to-r from-red-500 via-red-700 to-red-900 text-white shadow-md transition-all duration-300 hover:shadow-lg"
                            />
                        </div>
                    </div>

                    {/* Content Card */}
                    <div className="min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">

                        {/* Page Header */}
                        <div className="border-b border-gray-100 px-4 py-5 sm:px-6 sm:py-6">

                            {/* Breadcrumb */}
                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                <MdDashboard size={15} />

                                <span>My Account</span>

                                <MdKeyboardArrowRight size={17} />

                                <span className="font-semibold text-[#015BFA]">
                                    {activeItem?.label}
                                </span>
                            </div>

                            {/* Heading */}
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h1 className="text-xl font-extrabold tracking-tight text-[#061336] sm:text-2xl">
                                        {activeItem?.label}
                                    </h1>

                                    <p className="mt-1 text-xs leading-5 text-gray-400 sm:text-sm">
                                        Manage your {activeItem?.label.toLowerCase()} and account details.
                                    </p>
                                </div>

                                <Badge
                                    className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ${user?.isActive
                                        ? "bg-green-50 text-green-600"
                                        : "bg-red-50 text-red-600"
                                        }`}
                                >
                                    <MdCheckCircle size={15} />
                                    {user?.isActive ? "Active Account" : "Inactive Account"}
                                </Badge>
                            </div>
                        </div>

                        {/* Page Content */}
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="min-w-0 p-4 sm:p-5 md:p-6"
                        >
                            <Outlet />
                        </motion.div>
                    </div>
                </main>
            </div>
        </Container>
    );
};

export default Account;