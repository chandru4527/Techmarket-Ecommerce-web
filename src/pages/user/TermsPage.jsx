import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
    MdArrowBack,
    MdShoppingBag,
    MdPayment,
    MdLocalShipping,
    MdReplay,
    MdSecurity,
    MdPerson,
    MdGavel,
    MdContactSupport,
    MdVerified,
} from "react-icons/md";
import { Sparkles } from "lucide-react";

// components
import Container from "../../components/Container";

const TermsPage = () => {
    const sections = [
        {
            id: "introduction",
            icon: MdShoppingBag,
            title: "1. Introduction",
            content: [
                "Welcome to TechMarket, your online destination for the latest electronics, gadgets, and technology products.",
                "These Terms and Conditions explain the rules and guidelines for accessing and using our website. By browsing our website or placing an order, you agree to comply with these terms.",
                "Please read these conditions carefully before using our services.",
            ],
        },
        {
            id: "account",
            icon: MdPerson,
            title: "2. Account Registration",
            content: [
                "To access certain features, you may need to create a personal account by providing accurate and complete information.",
                "You are responsible for keeping your login credentials secure and maintaining the confidentiality of your account.",
                "Any activity performed through your account will be considered your responsibility. Please contact us immediately if you notice unauthorized access.",
            ],
        },
        {
            id: "products",
            icon: MdShoppingBag,
            title: "3. Products and Availability",
            content: [
                "TechMarket makes every effort to display accurate product descriptions, images, specifications, and other relevant information.",
                "Product availability may change without prior notice. We cannot guarantee that every product displayed on our website will always be available.",
                "Actual product appearance, packaging, or specifications may vary slightly depending on the manufacturer.",
            ],
        },
        {
            id: "pricing",
            icon: MdPayment,
            title: "4. Pricing and Payments",
            content: [
                "All product prices are displayed in the applicable currency and may include or exclude additional charges as indicated during checkout.",
                "We reserve the right to update product prices, discounts, and promotional offers at any time.",
                "Customers must provide valid payment information and complete payment through the available payment options.",
                "Orders may be cancelled if incorrect pricing or payment-related issues are identified.",
            ],
        },
        {
            id: "orders",
            icon: MdShoppingBag,
            title: "5. Orders and Confirmation",
            content: [
                "After placing an order, you will receive an order confirmation through the contact information provided during checkout.",
                "All orders are subject to product availability, payment verification, and final confirmation.",
                "TechMarket reserves the right to reject or cancel orders in cases of suspected fraud, incorrect information, or product availability issues.",
            ],
        },
        {
            id: "shipping",
            icon: MdLocalShipping,
            title: "6. Shipping and Delivery",
            content: [
                "We aim to deliver your orders within the estimated delivery timeframe provided during checkout.",
                "Delivery schedules may vary depending on your location, product availability, courier services, and unexpected circumstances.",
                "Customers are responsible for providing a correct and complete delivery address and valid contact details.",
                "We are not responsible for delays caused by external delivery services or circumstances beyond our reasonable control.",
            ],
        },
        {
            id: "returns",
            icon: MdReplay,
            title: "7. Returns and Refunds",
            content: [
                "Customers may request returns or refunds for eligible products according to our return and refund policy.",
                "Returned products must meet the applicable conditions regarding product condition, accessories, original packaging, and proof of purchase.",
                "Once a return request is approved and the returned product is verified, eligible refunds will be processed through the applicable payment method.",
                "Certain products may have specific return restrictions.",
            ],
        },
        {
            id: "privacy",
            icon: MdSecurity,
            title: "8. Privacy and Data Protection",
            content: [
                "We respect your privacy and take reasonable measures to protect the personal information you share with TechMarket.",
                "Your information may be used to manage your account, process orders, arrange deliveries, provide customer support, and improve our services.",
                "We implement reasonable security measures to help protect your personal information from unauthorized access.",
                "Please review our Privacy Policy to understand how your information is collected and handled.",
            ],
        },
        {
            id: "responsibilities",
            icon: MdGavel,
            title: "9. User Responsibilities",
            content: [
                "You agree to use TechMarket only for lawful purposes and in accordance with these Terms and Conditions.",
                "You must not attempt to misuse our website, interfere with its functionality, access restricted systems, or engage in fraudulent activities.",
                "Providing false information, attempting unauthorized transactions, or violating applicable laws is strictly prohibited.",
                "We reserve the right to restrict access when these responsibilities are violated.",
            ],
        },
        {
            id: "intellectual",
            icon: MdVerified,
            title: "10. Intellectual Property",
            content: [
                "All website content, including text, graphics, logos, designs, icons, and other materials, belongs to TechMarket or its respective content owners.",
                "You may not copy, reproduce, distribute, modify, or use our website content for commercial purposes without prior permission.",
                "All trademarks and product names mentioned on our website belong to their respective owners.",
            ],
        },
        {
            id: "changes",
            icon: MdGavel,
            title: "11. Changes to Terms",
            content: [
                "TechMarket reserves the right to update, modify, or replace these Terms and Conditions whenever necessary.",
                "Any changes will be published on this page along with an updated revision date.",
                "Your continued use of our website after changes are published indicates your acceptance of the revised terms.",
            ],
        },
        {
            id: "contact",
            icon: MdContactSupport,
            title: "12. Contact and Support",
            content: [
                "If you have questions, concerns, or need clarification regarding these Terms and Conditions, our support team is available to assist you.",
                "You can reach us through our Contact Us page for assistance related to orders, payments, returns, or website services.",
            ],
        },
    ];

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
                        Terms &{" "}
                        <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
                            Conditions
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                        Please read these terms carefully before using TechMarket.
                        These conditions explain your rights, responsibilities,
                        and guidelines for shopping with us.
                    </p>

                    <p className="mt-6 text-xs font-medium text-gray-400">
                        Last Updated: November 18, 2026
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
                                Welcome to TechMarket!
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-gray-500">
                                We are committed to providing a reliable, transparent,
                                and convenient online shopping experience. By using
                                our website, you agree to the terms outlined below.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Terms Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {sections.map((section, index) => (
                        <motion.section
                            key={section.id}
                            id={section.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
                            className="flex flex-col rounded-md border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                                    <section.icon size={23} />
                                </div>

                                <h2 className="text-base font-bold text-[#061336] sm:text-lg">
                                    {section.title}
                                </h2>
                            </div>

                            <div className="mt-5 space-y-3">
                                {section.content.map((text, i) => (
                                    <p
                                        key={i}
                                        className="text-sm leading-7 text-gray-500"
                                    >
                                        {text}
                                    </p>
                                ))}
                            </div>

                            {section.id === "contact" && (
                                <div className="mt-auto pt-5">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                                    >
                                        Contact Support
                                        <MdArrowBack className="rotate-180" size={18} />
                                    </Link>
                                </div>
                            )}
                        </motion.section>
                    ))}
                </div>

                {/* Bottom Note */}
                <Container className="rounded-md bg-[#061336] p-8 text-center sm:p-10">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-cyan-300">
                        <MdVerified size={30} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                        Thank You for Shopping with TechMarket!
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
                        We appreciate your trust and support. We look forward
                        to providing you with quality products and an excellent
                        shopping experience.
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

export default TermsPage;