import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
    MdPrivacyTip, MdPerson, MdSecurity, MdCookie, MdPayment, MdShare, MdLock,
    MdManageAccounts, MdChildCare, MdUpdate, MdEmail, MdArrowBack, MdArrowForward, MdVerified,
} from "react-icons/md";
import { Sparkles } from "lucide-react";

// components
import Container from "../../components/Container";

const sections = [
    {
        id: "information",
        title: "1. Information We Collect",
        icon: MdPerson,
        content: [
            {
                heading: "Personal Information",
                text: "When you create an account or place an order, we may collect your name, email address, phone number, billing address and shipping address.",
            },
            {
                heading: "Account Information",
                text: "We collect information associated with your TechMarket account, including your profile details, order history, wishlist and cart information.",
            },
            {
                heading: "Device Information",
                text: "We may collect information about your device, browser, IP address and interactions with our website to improve your shopping experience.",
            },
        ],
    },
    {
        id: "usage",
        title: "2. How We Use Your Information",
        icon: MdManageAccounts,
        content: [
            {
                heading: "Order Processing",
                text: "To process orders, manage payments, arrange deliveries and provide order updates.",
            },
            {
                heading: "Customer Support",
                text: "To respond to your questions, resolve complaints and provide customer assistance.",
            },
            {
                heading: "Personalization",
                text: "To improve product recommendations, personalize your shopping experience and remember your preferences.",
            },
            {
                heading: "Communication",
                text: "To send important account notifications, order confirmations, delivery updates and promotional communications where permitted.",
            },
        ],
    },
    {
        id: "google",
        title: "3. Google Authentication",
        icon: MdSecurity,
        content: [
            {
                text: "TechMarket allows users to sign in using their Google accounts. When you choose Google Sign-In, we receive certain information authorized by you, such as your name, email address and Google account identifier.",
            },
            {
                text: "We use this information to create or authenticate your TechMarket account. We do not receive your Google account password.",
            },
            {
                text: "You can manage your Google account security and connected application permissions through your Google account settings.",
            },
        ],
    },
    {
        id: "cookies",
        title: "4. Cookies & Tracking Technologies",
        icon: MdCookie,
        content: [
            {
                text: "We may use cookies and similar technologies to maintain your login session, remember your preferences, manage shopping cart information and understand website usage.",
            },
            {
                text: "You can manage or disable cookies through your browser settings. However, some website features may not function properly when cookies are disabled.",
            },
        ],
    },
    {
        id: "sharing",
        title: "5. Information Sharing",
        icon: MdShare,
        content: [
            {
                text: "We do not sell your personal information. We may share necessary information with trusted service providers who help us operate our ecommerce platform.",
            },
            {
                text: "This may include payment providers, delivery partners, hosting providers and technical service providers.",
            },
            {
                text: "We may also disclose information when required by applicable law or to protect our legal rights and the security of our platform.",
            },
        ],
    },
    {
        id: "payments",
        title: "6. Payment Security",
        icon: MdPayment,
        content: [
            {
                text: "Payments made through TechMarket may be processed by third-party payment service providers.",
            },
            {
                text: "Your payment information is handled according to the applicable security and privacy practices of the payment provider. We do not intentionally store complete card details on our servers.",
            },
        ],
    },
    {
        id: "protection",
        title: "7. Data Protection",
        icon: MdLock,
        content: [
            {
                text: "We take reasonable technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure or destruction.",
            },
            {
                text: "However, no method of electronic storage or internet transmission can be guaranteed to be completely secure.",
            },
        ],
    },
    {
        id: "rights",
        title: "8. Your Privacy Rights",
        icon: MdManageAccounts,
        content: [
            {
                text: "You may access and update your personal profile information through your TechMarket account.",
            },
            {
                text: "You may contact us to request access, correction or deletion of your personal information, subject to applicable legal requirements.",
            },
            {
                text: "You may also manage promotional communication preferences where such options are available.",
            },
        ],
    },
    {
        id: "deletion",
        title: "9. Account Deletion",
        icon: MdPerson,
        content: [
            {
                text: "If you no longer wish to use TechMarket, you may contact our support team to request account deletion.",
            },
            {
                text: "Some information may be retained when necessary to complete transactions, resolve disputes, prevent fraud or comply with applicable legal obligations.",
            },
        ],
    },
    {
        id: "children",
        title: "10. Children's Privacy",
        icon: MdChildCare,
        content: [
            {
                text: "TechMarket is not intended for children under the age permitted by applicable law. We do not knowingly collect personal information from children without appropriate authorization.",
            },
        ],
    },
    {
        id: "updates",
        title: "11. Changes to This Privacy Policy",
        icon: MdUpdate,
        content: [
            {
                text: "We may update this Privacy Policy from time to time to reflect changes in our services, business practices or applicable legal requirements.",
            },
            {
                text: "Any updated version will be published on this page with a revised effective date.",
            },
        ],
    },
];

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen space-y-5">

            {/* Hero */}
            <section className="relative overflow-hidden rounded-md bg-[#061336] px-4 py-5 sm:px-6 lg:px-8">
                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#015BFA]/30 blur-3xl" />
                <div className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[#00D9D9]/20 blur-3xl" />

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative mx-auto max-w-5xl text-center"
                >

                    <h1 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                        Privacy{" "}
                        <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
                            Policy
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                        Your privacy matters to us. Learn how TechMarket
                        collects, uses, stores and protects your personal
                        information when you use our services.
                    </p>

                    <p className="mt-6 text-xs font-medium text-gray-400">
                        Last Updated: December 4, 2026
                    </p>
                </motion.div>
            </section>

            {/* Content */}
            <div className="mx-auto space-y-4">

                {/* Welcome */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-md border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                            <Sparkles size={30} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-[#061336]">
                                Your Privacy Matters to Us!
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-gray-500">
                                At TechMarket, we are committed to protecting
                                your personal information and maintaining your
                                trust. This Privacy Policy explains how we
                                collect, use and protect your information when
                                you browse our website or make a purchase.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Privacy Policy Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {sections.map((section, index) => {
                        const Icon = section.icon;

                        return (
                            <motion.section
                                key={section.id}
                                id={section.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: 0.4,
                                    delay: (index % 2) * 0.1,
                                }}
                                className="flex flex-col rounded-md border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                                        <Icon size={23} />
                                    </div>

                                    <h2 className="text-base font-bold text-[#061336] sm:text-lg">
                                        {section.title}
                                    </h2>
                                </div>

                                <div className="mt-5 space-y-3">
                                    {section.content.map((item, i) => (
                                        <div key={i}>
                                            {item.heading && (
                                                <h3 className="mb-1 text-sm font-semibold text-gray-800">
                                                    {item.heading}
                                                </h3>
                                            )}

                                            <p className="text-sm leading-7 text-gray-500">
                                                {item.text}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {section.id === "rights" && (
                                    <div className="mt-auto pt-5">
                                        <Link
                                            to="/account"
                                            className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                                        >
                                            Manage My Account
                                            <MdArrowForward size={18} />
                                        </Link>
                                    </div>
                                )}

                                {section.id === "deletion" && (
                                    <div className="mt-auto pt-5">
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                                        >
                                            Request Account Deletion
                                            <MdArrowForward size={18} />
                                        </Link>
                                    </div>
                                )}
                            </motion.section>
                        );
                    })}
                </div>

                {/* Contact */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-md border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
                >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                                <MdEmail size={24} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#061336]">
                                    Questions About Your Privacy?
                                </h2>

                                <p className="mt-2 text-sm leading-7 text-gray-500">
                                    If you have questions or concerns about
                                    this Privacy Policy, our support team is
                                    available to assist you.
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                        >
                            Contact Support
                            <MdArrowForward size={18} />
                        </Link>
                    </div>
                </motion.div>

                {/* Bottom Note */}
                <Container className="rounded-md bg-[#061336] p-8 text-center sm:p-10">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-cyan-300">
                        <MdVerified size={30} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                        Your Trust, Our Responsibility!
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
                        Thank you for trusting TechMarket. We are committed
                        to maintaining your privacy and providing a safe,
                        secure and transparent shopping experience.
                    </p>

                    <Link
                        to="/"
                        className="mt-6 inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                    >
                        <MdArrowBack size={18} />
                        Back to Home
                    </Link>
                </Container>
            </div>
        </div>
    );
};

export default PrivacyPolicy;