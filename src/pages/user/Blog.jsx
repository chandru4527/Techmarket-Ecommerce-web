import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
    MdSearch, MdCalendarToday, MdPerson, MdAccessTime, MdArrowForward, MdArticle,
    MdEmail, MdTrendingUp,
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import Input from "../../components/forms/Input";
import Container from "../../components/Container";
import Image from "../../components/media/Image";
import EmptyState from "../../components/EmptyState";

const categories = [
    "All",
    "Technology",
    "Laptops",
    "Mobiles",
    "Accessories",
    "Buying Guides",
];

const blogs = [
    {
        id: 1,
        title: "Top 10 Best Laptops to Buy in 2026",
        category: "Laptops",
        author: "TechMarket Team",
        date: "December 02, 2026",
        readTime: "6 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399736/blog1_rvhpmx.webp",
        slug: "best-laptops-2026",
        description: "Choosing the right laptop in 2026 can be challenging with so many brands, models and configurations available. Whether you're a student attending online classes, a professional managing everyday workloads, a creative working with demanding software, or a gamer looking for powerful performance, finding the perfect laptop makes a big difference.",
    },
    {
        id: 2,
        title: "Smartphone Buying Guide",
        description: "From camera quality to battery performance, discover the important features to check when choosing your next smartphone.",
        category: "Mobiles",
        author: "TechMarket Team",
        date: "November 28, 2026",
        readTime: "5 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399736/blog2_yib3xk.webp",
        slug: "smartphone-buying-guide",
    },
    {
        id: 3,
        title: "Wireless Earbuds vs Headphones",
        description: "Understand the differences between wireless earbuds and headphones and find the right audio companion for your lifestyle.",
        category: "Accessories",
        author: "TechMarket Team",
        date: "November 24, 2026",
        readTime: "4 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399735/blog3_cpkpcp.webp",
        slug: "earbuds-vs-headphones",
    },
    {
        id: 4,
        title: "The Future of Technology: Trends to Watch",
        description: "Discover exciting technology trends shaping the future, from artificial intelligence to smart connected devices.",
        category: "Technology",
        author: "TechMarket Team",
        date: "November 20, 2026",
        readTime: "7 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399735/blog4_wjlmo0.webp",
        slug: "future-of-technology",
    },
    {
        id: 5,
        title: "How to Choose the Perfect Smartwatch",
        description: "Learn about fitness tracking, battery life, display quality and other features to consider before buying a smartwatch.",
        category: "Buying Guides",
        author: "TechMarket Team",
        date: "November 16, 2026",
        readTime: "5 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399735/blog5_af3mla.webp",
        slug: "smartwatch-buying-guide",
    },
    {
        id: 6,
        title: "Essential Laptop Accessories for Productivity",
        description: "Upgrade your workspace with useful laptop accessories that improve comfort, productivity and everyday performance.",
        category: "Accessories",
        author: "TechMarket Team",
        date: "November 12, 2026",
        readTime: "4 min read",
        image: "https://res.cloudinary.com/dhlflr2cc/image/upload/v1796399735/blog6_enqhxu.webp",
        slug: "essential-laptop-accessories",
    },
];

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");

    const filteredBlogs = blogs.filter((blog) => {
        const matchesCategory =
            activeCategory === "All" || blog.category === activeCategory;

        const matchesSearch =
            blog.title.toLowerCase().includes(search.toLowerCase()) ||
            blog.description.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const featuredBlog = blogs[0];

    return (
        <div className="min-h-screen space-y-5">

            {/* Hero */}
            <section className="relative overflow-hidden rounded-md bg-[#061336] px-4 py-10 sm:px-6 lg:px-8">
                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#015BFA]/30 blur-3xl" />
                <div className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-[#00D9D9]/20 blur-3xl" />

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative mx-auto max-w-4xl text-center"
                >
                    <div className="flex items-center justify-center">
                        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white sm:mt-6 sm:text-4xl lg:text-5xl">
                            {/* <MdArticle className="shrink-0" size={28} /> */}
                            <span>
                                Explore Our{" "}
                                <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
                                    Tech Blog
                                </span>
                            </span>
                        </h1>
                    </div>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                        Discover the latest technology trends, expert buying guides, product insights and tips to make smarter technology choices.
                    </p>
                </motion.div>
            </section>

            {/* Featured Blog */}
            <section>
                <div className="mb-4 flex items-center gap-2">
                    <MdTrendingUp className="text-[#015BFA]" size={24} />
                    <h2 className="text-xl font-bold text-[#061336]">
                        Featured Article
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 overflow-hidden rounded-md md:grid-cols-2 md:gap-5 lg:gap-8">
                    <div className="h-50 overflow-hidden md:h-full md:min-h-60 lg:min-h-100">
                        <Image
                            src={featuredBlog.image}
                            alt={featuredBlog.title}
                            className="h-full w-full rounded-md object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    <div className="flex flex-col justify-center px-1 md:px-3 lg:px-5 lg:py-6">
                        <Badge appearance="light" rounded="md" variant="primary">
                            {featuredBlog.category}
                        </Badge>

                        <h2 className="mt-3 text-xl leading-tight font-bold text-[#061336] sm:text-xl md:mt-4 lg:text-3xl xl:text-4xl">
                            {featuredBlog.title}
                        </h2>

                        <p className="mt-2 text-sm leading-5 text-gray-500 lg:leading-7
                         lg:mt-4 md:text-sm text-justify line-clamp-4">
                            {featuredBlog.description}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400 sm:text-sm md:mt-3">
                            <span className="flex items-center gap-1.5">
                                <MdCalendarToday size={15} />
                                {featuredBlog.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MdAccessTime size={16} />
                                {featuredBlog.readTime}
                            </span>
                        </div>

                        <Link
                            to={`/blog`}
                            className="mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-2 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/20 lg:mt-6"
                        >
                            Read Article
                            <MdArrowForward size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Blog Listing */}
            <section className="space-y-5">

                {/* Heading and Search */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-bold text-[#061336]">
                            Latest Articles
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Explore our latest technology articles and guides.
                        </p>
                    </div>

                    <div className="relative w-full sm:max-w-xs">
                        <Input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search articles..."
                            className="w-full rounded-md border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#015BFA]"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant="transparent"
                            onClick={() => setActiveCategory(category)}
                            className={`shrink-0 rounded-md px-4 py-2.5 text-sm font-medium transition ${activeCategory === category
                                ? "bg-[#015BFA] text-white shadow-md shadow-blue-500/20"
                                : "border border-gray-200 bg-white text-gray-600 hover:border-blue-600 hover:text-[#015BFA]"
                                }`}
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* Blog Cards */}
                {filteredBlogs.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredBlogs.map((blog, index) => (
                            <motion.article
                                key={blog.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: 0.4,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="group overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg
                                 hover:shadow-blue-900/5"
                            >
                                <div className="relative h-52 overflow-hidden">
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <Badge
                                        className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm"
                                        text={blog.category}
                                    />

                                </div>

                                <div className="flex flex-col p-5">
                                    <div className="flex items-center gap-3 text-xs text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <MdCalendarToday size={14} className="text-blue-600" />
                                            {blog.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MdAccessTime size={15} className="text-blue-600" />
                                            {blog.readTime}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 line-clamp-2 text-lg font-bold text-[#061336] transition group-hover:text-[#015BFA]">
                                        {blog.title}
                                    </h3>

                                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
                                        {blog.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                                            <MdPerson size={16} />
                                            {blog.author}
                                        </span>

                                        <Link
                                            to={`/blog`}
                                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#015BFA] transition-all hover:translate-x-1"
                                        >
                                            Read More
                                            <MdArrowForward size={17} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (

                    <EmptyState
                        className="shadow-none"
                        variant="primary"
                        size="sm"
                        icon={MdArticle}
                        title=" No Articles Found"
                        description=" Try searching with a different keyword or category."
                        action={
                            <Button
                                onClick={() => {
                                    setSearch("");
                                    setActiveCategory("All");
                                }}
                                className="mt-5 rounded-md bg-[#015BFA] px-5 py-2 text-sm font-semibold text-white"
                                text="Clear Filters"
                            />
                        }
                    />
                )}
            </section>

            {/* Newsletter */}
            <Container className="relative overflow-hidden rounded-md bg-[#061336] p-7 sm:p-10">
                <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#015BFA]/20 blur-3xl" />

                <div className="relative mx-auto max-w-2xl text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-white/10 text-cyan-300">
                        <MdEmail size={30} />
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                        Stay Updated with TechMarket
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                        Discover the latest technology news, product launches
                        and exclusive buying guides.
                    </p>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row"
                    >
                        <input
                            type="email"
                            required
                            placeholder="Enter your email address"
                            className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-400 focus:border-[#00D9D9]"
                        />

                        <button
                            type="submit"
                            className="rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </Container>

        </div>
    );
};

export default Blog;