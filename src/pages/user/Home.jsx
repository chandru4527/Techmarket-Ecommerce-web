import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
  ArrowRight, Zap, Clock, Sparkles, Mail, Send,
  Truck, RotateCcw, ShieldCheck, Award,
} from "lucide-react";

// components
import Input from "../../components/forms/Input";
import Button from "../../components/Button";
import Badge from "../../components/Badge";

// page components
import Carousel from "../../components/Carousel";
import CategoriesSlide from "../../components/pages/CategoriesSlide";
import ProductCard from "../../components/pages/ProductCard";
import ProductsListCard from "../../components/pages/ProductsListCard";

// hooks
import { useActiveBanners } from '../../hooks/user/useBanners';
import { useAllProducts } from "../../hooks/user/useShop";

// imgs
import images from "../../theme/images";

// benefits
const benefits = [
  {
    id: 1,
    icon: Truck,
    title: "Free Shipping",
    description: "When ordering over $100",
  },
  {
    id: 2,
    icon: RotateCcw,
    title: "Free Return",
    description: "Get return within 30 days",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% secure online payment",
  },
  {
    id: 4,
    icon: Award,
    title: "Best Quality",
    description: "Original product guaranteed",
  },
];

const Home = () => {

  const { data: slides, isLoading } = useActiveBanners();

  const { data, isLoading: isProduct, } = useAllProducts({ isFeatured: true, });

  const products = data?.pages?.flatMap((page) => page?.result?.products || []) || [];

  const isFeatured = products?.filter(item => item?.isFeatured).slice(0, 6) || [];

  return (
    <div className="space-y-5">

      {/* slider */}
      <Carousel
        slides={slides}
        loading={isLoading}
      />

      {/* categories */}
      <CategoriesSlide />

      {/* Featured Products */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#061336] md:text-3xl lg:text-4xl">
              Featured{" "}
              <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
                Products
              </span>
            </h2>
            <p className="mt-1 max-w-lg text-sm leading-6 text-gray-500 md:text-base">
              Explore our handpicked selection of the latest tech products.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-4 lg:grid-cols-6 lg:gap-5">
          {isProduct ? (
            Array.from({ length: 6 }).map((_, index) => (
              <ProductCard
                key={index}
                loading={true}
              />
            ))
          ) : (
            isFeatured.map((product) => (
              <ProductCard
                key={product?._id}
                product={product}
              />
            ))
          )}
        </div>
      </section>

      {/* offers */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative isolate overflow-hidden rounded-md bg-cover bg-center bg-no-repeat px-4 py-7 sm:px-8 sm:py-10 lg:px-14 lg:py-12"
          style={{ backgroundImage: `url(${images.banners.offers})` }}
        >
          <div className="absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full bg-[#00D9D9]/20 blur-3xl sm:h-80 sm:w-80" />
          <div className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#015BFA]/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <Badge className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#00D9D9] backdrop-blur-sm sm:px-4 sm:py-2 sm:text-xs">
              <Zap size={14} />
              Limited Time Offer
            </Badge>

            <h2 className="mt-4 text-[27px] font-extrabold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
              Upgrade Your Tech
              <span className="mt-1 block bg-linear-to-r from-[#015BFA] via-[#00A8FF] to-[#00D9D9] bg-clip-text text-transparent">
                Save More Today!
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-6 text-[#CBDDFE] sm:mt-4 sm:text-sm sm:leading-7 lg:text-base">
              Discover amazing deals on your favorite gadgets.
              Get premium technology at unbeatable prices.
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 sm:mt-8 sm:justify-start sm:gap-10">
              <div className="shrink-0">
                <p className="text-[10px] font-medium text-[#CBDDFE] sm:text-sm">
                  Exclusive Discounts
                </p>

                <p className="mt-0.5 text-3xl font-black leading-none text-white sm:text-5xl">
                  40%
                  <span className="ml-1 text-sm font-bold text-[#00D9D9] sm:text-xl">
                    OFF
                  </span>
                </p>
              </div>

              <div className="flex min-w-0 flex-col items-end gap-2 sm:items-start">
                <Link
                  to="/shop"
                  className="group flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-4 py-2.5 text-xs font-bold text-[#015BFA] shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#015BFA] hover:text-white sm:px-7 sm:py-3 sm:text-sm"
                >
                  Shop Deals
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 sm:h-4.5 sm:w-4.5"
                  />
                </Link>

                <span className="flex items-center gap-1.5 whitespace-nowrap text-[9px] text-[#CBDDFE] sm:text-xs">
                  <Clock size={13} className="shrink-0 text-[#00D9D9]" />
                  Limited Time Only
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* benifits */}
      <section>
        <div className="grid grid-cols-2 gap-2 rounded-md border border-gray-100 bg-white p-2 shadow-sm sm:gap-3 md:p-5 lg:grid-cols-4 lg:gap-0 lg:p-7">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group flex flex-col items-center gap-2 px-1 py-2 text-center sm:flex-row sm:gap-3 sm:px-3 sm:py-4 sm:text-left lg:justify-center lg:border-r lg:border-gray-100 lg:last:border-r-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#015BFA] transition-all duration-300 group-hover:bg-linear-to-r group-hover:from-[#015BFA] group-hover:to-[#00D9D9] group-hover:text-white sm:h-12 sm:w-12 lg:h-14 lg:w-14">
                  <Icon size={21} strokeWidth={1.8} className="sm:hidden" />
                  <Icon size={24} strokeWidth={1.8} className="hidden sm:block lg:hidden" />
                  <Icon size={27} strokeWidth={1.8} className="hidden lg:block" />
                </div>

                <div>
                  <h3 className="text-xs font-bold leading-4 text-[#061336] sm:text-sm lg:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5 lg:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* topselling product */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-8 sm:gap-5"
        >
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#061336] sm:text-3xl lg:text-4xl">
              Top Selling{" "}
              <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
                Products
              </span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-5 text-gray-500 sm:mt-3 sm:text-base sm:leading-6">
              Discover the most popular tech products loved by our customers.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 md:gap-5 lg:grid-cols-2">
          {isProduct ? (
            Array.from({ length: 6 }).map((_, index) => (
              <ProductsListCard key={index} loading />
            ))
          ) : (
            isFeatured.slice(0, 6).map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
              >
                <ProductsListCard product={product} />
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* subcription */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative isolate overflow-hidden rounded-md bg-cover bg-center bg-no-repeat px-4 py-6 sm:px-8 sm:py-10 lg:px-16 lg:py-12"
          style={{ backgroundImage: `url(${images.banners.subscription})` }}
        >
          <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[#00D9D9]/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 -z-10 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute inset-0 -z-10 bg-black/60" />

          <div className="relative z-10 grid items-center gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="text-start lg:text-left">
              <Badge className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#061336]/40 px-3 py-1.5 text-[10px] font-semibold text-cyan-400 backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
                <Sparkles size={14} />
                Stay Connected
              </Badge>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-gray-200 sm:mt-5 sm:text-4xl lg:text-5xl">
                Get The Latest
                <span className="block bg-linear-to-r from-blue-500 via-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                  Tech Updates!
                </span>
              </h2>

              <p className=" mt-2 max-w-lg text-xs leading-5 text-white/85 sm:mt-4 sm:text-base sm:leading-7 lg:mx-0">
                Subscribe to our newsletter and receive exclusive
                deals, new arrivals and exciting tech updates.
              </p>
            </div>

            <div className="w-full">
              <form
                // onSubmit={handleSubmit}
                className="flex items-center gap-1.5 rounded-md bg-white p-1.5 shadow-xl sm:gap-2 sm:p-2"
              >
                <div className="flex min-w-0 flex-1 items-center gap-1.5 px-2 sm:gap-3 sm:px-3">
                  <Mail
                    size={19}
                    className="shrink-0 text-[#015BFA] sm:h-5 sm:w-5"
                  />

                  <Input
                    type="email"
                    // value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full min-w-0 bg-transparent py-2.5 text-xs text-[#061336] outline-none placeholder:text-gray-400 sm:py-3 sm:text-sm"
                  />
                </div>

                <Button
                  type="button"
                  icon={Send}
                  iconPosition="end"
                  iconSize={15}
                  text="Subscribe"
                  className="flex shrink-0 items-center justify-center gap-1 rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] px-3 py-2.5 text-[11px] font-bold text-white transition hover:brightness-110 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                />
              </form>

              <p className="mt-2 text-center text-[10px] text-blue-100 sm:mt-4 sm:text-left sm:text-xs">
                Join our newsletter. No spam, unsubscribe anytime.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;