import React from "react";

// icons
import {
    MdInfoOutline, MdStorefront, MdCode, MdPerson, MdCopyright,
    MdVerified, MdLanguage, MdStorage, MdAccountTree,
    MdShoppingBag, MdPayment, MdLocalShipping,
    MdAccountBalance,
} from "react-icons/md";

// components
import PageHeader from "../../components/PageHeader";
import Container from "../../components/Container";
import Badge from "../../components/Badge";

const About = () => {

    const appInfo = [
        {
            label: "Application Name",
            value: "TechMarket",
            icon: MdStorefront,
            iconBg: "bg-[#015BFA]/10",
            iconColor: "text-[#015BFA]",
        },
        {
            label: "Version",
            value: "1.0.0",
            icon: MdVerified,
            iconBg: "bg-green-100",
            iconColor: "text-green-600",
        },
        {
            label: "Environment",
            value: import.meta.env.MODE === "production" ? "Production" : "Development",
            icon: MdStorage,
            iconBg: "bg-violet-100",
            iconColor: "text-violet-600",
        },
        {
            label: "Developer",
            value: "Chandrukumar C",
            icon: MdPerson,
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            label: "Technologies",
            value: "React, Tailwind CSS, Zustand",
            icon: MdCode,
            iconBg: "bg-sky-100",
            iconColor: "text-sky-600",
        },
        {
            label: "State Management",
            value: "TanStack Query",
            icon: MdAccountTree,
            iconBg: "bg-orange-100",
            iconColor: "text-orange-600",
        },
        {
            label: "Language",
            value: "English",
            icon: MdLanguage,
            iconBg: "bg-teal-100",
            iconColor: "text-teal-700",
        },
        {
            label: "Project Type",
            value: "Electronics Ecommerce Website",
            icon: MdShoppingBag,
            iconBg: "bg-[#00D9D9]/15",
            iconColor: "text-cyan-600",
        },
        {
            label: "Payment",
            value: "Secure Online Payments",
            icon: MdPayment,
            iconBg: "bg-indigo-100",
            iconColor: "text-indigo-600",
        },
        {
            label: "Delivery",
            value: "Product Shipping & Order Tracking",
            icon: MdLocalShipping,
            iconBg: "bg-emerald-100",
            iconColor: "text-emerald-600",
        },
        {
            label: "Payment Gateway",
            value: "Razorpay",
            icon: MdAccountBalance,
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
        },
        {
            label: "Copyright",
            value: `© ${new Date().getFullYear()} TechMarket. All rights reserved.`,
            icon: MdCopyright,
            iconBg: "bg-rose-100",
            iconColor: "text-rose-600",
        },
    ];

    return (
        <div className="space-y-5">

            <PageHeader
                title="About TechMarket"
                titleIcon={MdInfoOutline}
                description="Discover more about TechMarket, your destination for the latest electronics and technology products"
            />

            <Container className="rounded-md! p-0">

                <div className="relative overflow-hidden rounded-md bg-linear-to-br from-[#015BFA] via-[#0345C5] to-[#061336] px-5 py-8 sm:px-8 sm:py-10">

                    <div className="pointer-events-none absolute left-[35%] top-[20%] h-16 w-16 animate-pulse rounded-full bg-white/20 blur-md" />
                    <div className="pointer-events-none absolute right-[25%] top-[25%] h-7 w-7 animate-pulse rounded-full bg-white/35 blur-md" />
                    <div className="pointer-events-none absolute left-[20%] top-[65%] h-5 w-5 animate-pulse rounded-full bg-white/20 blur-md" />
                    <div className="pointer-events-none absolute bottom-[15%] left-[42%] h-6 w-6 rounded-full bg-white/30 blur-md" />
                    <div className="pointer-events-none absolute right-[40%] top-[45%] h-4 w-4 rounded-full bg-white/40 blur-md" />
                    <div className="pointer-events-none absolute left-[12%] top-[40%] h-3 w-3 rounded-full bg-white/35 blur-md" />

                    <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-6 sm:text-left">

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-sm sm:h-24 sm:w-24">
                            <MdStorefront size={48} />
                        </div>

                        <div className="min-w-0 flex-1">

                            <div className="mb-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">

                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-white/90">
                                    ELECTRONICS STORE
                                </span>

                                <Badge
                                    variant="success"
                                    className="rounded-full border border-white/20"
                                >
                                    <span className="inline-flex items-center gap-1">
                                        <MdVerified size={14} />
                                        v1.0.0
                                    </span>
                                </Badge>

                            </div>

                            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                TechMarket
                            </h2>

                            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/80 sm:mx-0 sm:text-base">
                                Your one-stop destination for the latest electronics,
                                gadgets, and innovative technology. Discover quality
                                products and enjoy a seamless online shopping experience.
                            </p>

                        </div>
                    </div>
                </div>
            </Container>

            <Container className="overflow-hidden rounded-md border border-gray-200 bg-white p-0 shadow-sm">

                <div className="p-5 sm:p-8">

                    <div className="mb-5">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Website Information
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Technical details and general information about the TechMarket platform.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                        {appInfo.map(({ label, value, icon: Icon, iconBg, iconColor }) => (
                            <div
                                key={label}
                                className="flex min-w-0 items-start gap-3 rounded-md border border-gray-200 bg-white p-4 transition hover:border-[#015BFA]/40"
                            >
                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}>
                                    <Icon size={21} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm text-gray-500">
                                        {label}
                                    </p>

                                    <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-800 sm:text-base">
                                        {value}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                    <div className="mt-6 rounded-md border border-blue-100 bg-blue-50/60 p-4 sm:p-5">

                        <div className="flex items-start gap-3">

                            <MdInfoOutline
                                size={23}
                                className="mt-0.5 shrink-0 text-[#015BFA]"
                            />

                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    About This Project
                                </h3>

                                <p className="mt-1 text-justify text-sm leading-6 text-gray-600">
                                    TechMarket is a modern electronics ecommerce platform
                                    designed to provide customers with a convenient way to
                                    explore and purchase the latest technology products.
                                    From smartphones and laptops to accessories and gadgets,
                                    TechMarket brings a wide range of products together in
                                    one place. The platform focuses on a user-friendly
                                    shopping experience with product discovery, category
                                    filtering, wishlist management, shopping cart,
                                    secure authentication, and order management.
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </Container>
        </div>
    );
};

export default About;