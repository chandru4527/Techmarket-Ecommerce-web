import React from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";

// icons
import {
    MdPerson, MdPayment, MdShoppingBag, MdShoppingCart, MdFavorite, MdLocalOffer, MdStars,
    MdAccountBalanceWallet, MdCardGiftcard, MdCheckCircle, MdKeyboardArrowRight, MdLogout,
    MdPersonOff,
} from "react-icons/md";

// components
import Avatar from "../../components/Avatar";
import Button from "../../components/Button";
import Badge from "../../components/Badge";
import Container from "../../components/Container";
import EmptyState from "../../components/EmptyState";

// hooks
import { useCurrentUser, useLogout } from "../../hooks/useAuth";

// modals screens
import Confirmation from "../../modals/Confirmation";

// utils
import toastify from "../../utils/toastify";

// store
import useModalStore from "../../store/useModalStore";

// image
import images from "../../theme/images";

const menuItems = [
    { id: "profile", label: "My Profile", icon: MdPerson, path: "/account/profile" },
    { id: "cart", label: "My Cart", icon: MdShoppingCart, path: "/cart" },
    { id: "favorites", label: "My Favorites", icon: MdFavorite, path: "/wishlist" },
    { id: "payments", label: "Payments", icon: MdPayment, path: "/account/payments" },
    { id: "orders", label: "My Orders", icon: MdShoppingBag, path: "/account/orders" },
    { id: "coupons", label: "Coupons", icon: MdLocalOffer, path: "/account/coupons" },
    { id: "rewards", label: "Rewards", icon: MdStars, path: "/account/rewards" },
    { id: "wallet", label: "Wallet", icon: MdAccountBalanceWallet, path: "/account/wallet" },
    { id: "gifts", label: "Gift Cards", icon: MdCardGiftcard, path: "/account/gifts" },
];

const Account = () => {

    const { pathname } = useLocation();
    const navigate = useNavigate();

    const { openModal, closeModal, setActionLoading } = useModalStore();

    const { data: user, isLoading, isError } = useCurrentUser();
    const { mutate: logout, isPending: isLoggingOut } = useLogout();

    // console.log(user);

    const ProfileSkeleton = () => (

        <Container className="p-0 shadow-none">

            <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
                <aside className="overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
                    <div className="bg-gray-100 p-6">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 animate-pulse rounded-full bg-gray-300" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-24 animate-pulse rounded bg-gray-300" />
                                <div className="h-4 w-32 animate-pulse rounded bg-gray-300" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 p-3">
                        <div className="mb-5 h-3 w-28 animate-pulse rounded bg-gray-200" />
                        <nav className="flex gap-1 overflow-x-auto scrollbar-none pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <div key={item} className="flex shrink-0 items-center gap-3 rounded-md px-4 py-3 lg:w-full">
                                    <div className="h-5 w-5 shrink-0 animate-pulse rounded bg-gray-200" />
                                    <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                                    <div className="ml-auto hidden h-5 w-5 animate-pulse rounded bg-gray-200 lg:block" />
                                </div>
                            ))}
                        </nav>

                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <div className="h-11 w-full animate-pulse rounded-md bg-gray-200" />
                        </div>
                    </div>
                </aside>

                <main className="min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-3 py-4 md:p-5">
                        <div className="h-3 w-32 animate-pulse rounded bg-gray-200" />
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="h-7 w-40 animate-pulse rounded bg-gray-200" />
                            <div className="flex items-center gap-3">
                                <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
                                <div className="h-7 w-28 animate-pulse rounded-full bg-gray-200" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8 p-3 md:p-5">
                        <div>
                            <div className="mb-6 h-5 w-36 animate-pulse rounded bg-gray-200" />
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {[1, 2, 3, 4].map((item) => (
                                    <div key={item} className="space-y-2">
                                        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                                        <div className="h-11 w-full animate-pulse rounded-md bg-gray-100" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="mb-6 h-5 w-36 animate-pulse rounded bg-gray-200" />
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {[1, 2, 3, 4, 5].map((item) => (
                                    <div key={item} className={`space-y-2 ${item === 1 ? "sm:col-span-2" : ""}`}>
                                        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                                        <div className="h-11 w-full animate-pulse rounded-md bg-gray-100" />
                                    </div>
                                ))}
                            </div>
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
                title={isError ? "Unable to Load Profile" : "Profile Not Found"}
                description={
                    isError
                        ? "Something went wrong while loading your profile. Please try again."
                        : "We couldn't find your profile information."
                }
                variant="minimal"
                size="lg"
                className="min-h-100"
            // action={
            //    <Link to={}/>
            // }
            />
        );
    }

    // logout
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

    const activeItem = menuItems.find((item) => item.path === pathname) || menuItems[0];

    return (
        <Container className="p-0 shadow-none">
            <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
                <aside className="min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">
                    <div className="relative overflow-hidden bg-linear-to-br from-[#061336] to-[#015BFA] p-6 text-white">
                        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-18 border-white/10" />

                        <div className="relative flex items-center gap-3">
                            <Avatar src={user?.profileImage || ""} name={user?.name || "User"} ring />
                            <div className="min-w-0">
                                <p className="text-xs text-white/70">Welcome back,</p>
                                <h2 className="mt-1 truncate font-bold text-xs uppercase">{user?.name || "User"}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="p-3">
                        <p className="mb-3 px-3 pt-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                            Account Settings
                        </p>

                        <nav className="flex gap-1 overflow-x-auto scrollbar-none pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                            {menuItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.id}
                                        to={item.path}
                                        end
                                        className={({ isActive }) =>
                                            `relative flex shrink-0 cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-medium transition-all lg:w-full ${isActive
                                                ? "text-[#015BFA] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:rounded-full after:bg-[#015BFA] lg:bg-blue-50 lg:after:hidden"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-[#015BFA]"
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                {isActive && (
                                                    <span className="absolute bottom-1 left-0 top-1 hidden w-1 rounded-r-full bg-[#015BFA] lg:block" />
                                                )}

                                                <Icon size={20} className="shrink-0" />

                                                <span className="whitespace-nowrap">{item.label}</span>

                                                <MdKeyboardArrowRight
                                                    size={19}
                                                    className={`ml-auto hidden lg:block ${isActive ? "text-[#015BFA]" : "text-gray-300"
                                                        }`}
                                                />
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </nav>

                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <Button
                                type="button"
                                variant="danger"
                                text="Logout"
                                icon={MdLogout}
                                loadingText="Logging out..."
                                loading={isLoggingOut}
                                onClick={handleLogout}
                                className="w-full"
                            />
                        </div>
                    </div>
                </aside>

                <main className="min-w-0 overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-3 py-4 md:p-5">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span>My Account</span>
                            <MdKeyboardArrowRight size={16} />
                            <span className="font-semibold text-[#015BFA]">{activeItem?.label}</span>
                        </div>

                        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h1 className="text-xl font-extrabold text-[#061336] sm:text-2xl">
                                {activeItem?.label}
                            </h1>

                            <div className="flex flex-wrap items-center gap-3">
                                {/* <span className="text-xs font-medium text-gray-500">{formatDate(user?.createdAt)}</span> */}
                                <Badge className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-600">
                                    <MdCheckCircle size={15} />
                                    {user?.isActive ? "Active" : "Inactive"}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 md:p-5">
                        <Outlet />
                    </div>
                </main>
            </div>
        </Container>
    );
};

export default Account;