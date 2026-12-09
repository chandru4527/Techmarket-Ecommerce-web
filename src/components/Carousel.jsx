import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";

// swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// icons
import { MdArrowBackIosNew, MdArrowForward, MdArrowForwardIos } from "react-icons/md";

// components
import Button from "../components/Button";
import Image from "../components/media/Image";

const Carousel = ({
    slides = [],
    autoplay = true,
    delay = 5000,
    showArrows = true,
    showDots = true,
    effect = "slide",
    loading = false
}) => {
    
    const navigate = useNavigate();
    const [activeSlide, setActiveSlide] = useState(0);

    const textVariants = {
        hidden: {
            opacity: 0,
            y: 35
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    if (loading) {
        return (
            <div className="relative w-full animate-pulse overflow-hidden rounded-md bg-gray-200">
                <div className="flex min-h-64 items-center md:min-h-100 lg:min-h-145">
                    <div className="w-full max-w-2xl px-5 py-10 md:px-10 lg:px-16">
                        <div className="h-5 w-32 rounded-full bg-gray-300" />
                        <div className="mt-5 h-9 w-3/4 rounded-md bg-gray-300 md:h-12" />
                        <div className="mt-3 h-4 w-full max-w-md rounded bg-gray-300" />
                        <div className="mt-3 h-4 w-2/3 max-w-sm rounded bg-gray-300" />
                        <div className="mt-8 h-11 w-36 rounded-lg bg-gray-300" />
                    </div>
                </div>

                {showDots && (
                    <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                        <div className="h-2 w-7 rounded-full bg-gray-400" />
                        <div className="h-2 w-2 rounded-full bg-gray-300" />
                        <div className="h-2 w-2 rounded-full bg-gray-300" />
                    </div>
                )}
            </div>
        );
    }

    if (!slides.length) {
        return (
            <div className="group relative flex h-80 w-full items-center justify-center overflow-hidden rounded-md bg-linear-to-br from-[#061336] via-[#0b2460] to-[#015BFA] sm:h-95 md:h-110 lg:h-145">
                {/* Background Glow */}
                <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#015BFA]/30 blur-[90px]" />
                <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#00D9D9]/20 blur-[100px]" />

                {/* Floating Bubbles */}
                {[
                    { size: "h-20 w-20", left: "10%", top: "15%", delay: 0 },
                    { size: "h-12 w-12", left: "25%", top: "75%", delay: 1 },
                    { size: "h-28 w-28", left: "78%", top: "15%", delay: 0.5 },
                    { size: "h-16 w-16", left: "88%", top: "70%", delay: 1.5 },
                    { size: "h-8 w-8", left: "65%", top: "85%", delay: 0.8 },
                    { size: "h-10 w-10", left: "45%", top: "10%", delay: 1.2 },
                ].map((bubble, index) => (
                    <motion.div
                        key={index}
                        className={`absolute ${bubble.size} rounded-full border border-white/15 bg-white/5 backdrop-blur-sm`}
                        style={{
                            left: bubble.left,
                            top: bubble.top,
                        }}
                        animate={{
                            y: [0, -25, 0],
                            x: [0, 12, 0],
                            scale: [1, 1.12, 1],
                        }}
                        transition={{
                            duration: 5 + index,
                            delay: bubble.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                {/* Decorative Dots */}
                <div className="absolute inset-0 opacity-20">
                    <div className="h-full w-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-size-[30px_30px]" />
                </div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative z-10 mx-auto max-w-2xl px-5 py-12 text-center"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="mx-auto inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider text-white"
                    >
                        <span className="h-2 w-2 animate-pulse rounded-full" />
                        SOMETHING NEW IS COMING
                    </motion.div>

                    {/* Heading */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-2xl md:text-3xl lg:text-5xl"
                    >
                        Upgrade Your World.
                        <span className="mt-2 block bg-linear-to-r from-[#00D9D9] to-[#75c7ff] bg-clip-text text-transparent">
                            Something Exciting Awaits.
                        </span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.7 }}
                        className="mx-auto mt-3 max-w-lg text-xs leading-5 text-white/65 md:text-sm sm:leading-6"
                    >
                        We're preparing an exciting collection of technology
                        and amazing deals. Explore our latest products and
                        discover something you'll love.
                    </motion.p>

                    {/* Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.7 }}
                        className="mt-8"
                    >
                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3 text-sm font-bold text-[#061336] shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 sm:px-9"
                        >
                            Explore Products
                            <MdArrowForward size={18} />
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Bottom Decorative Glow */}
                <div className="absolute bottom-0 left-1/2 h-1 w-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-transparent via-[#00D9D9] to-transparent opacity-60 blur-sm" />
            </div>
        );
    }

    return (
        <div className="group relative w-full overflow-hidden rounded-md">

            <Swiper
                modules={[Autoplay, Navigation, Pagination, EffectFade]}
                effect={effect}
                loop={slides.length > 1}
                speed={700}
                autoplay={autoplay ? { delay, disableOnInteraction: false } : false}
                onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
                navigation={
                    showArrows
                        ? {
                            prevEl: ".carousel-prev",
                            nextEl: ".carousel-next",
                        }
                        : false
                }
                pagination={showDots ? { clickable: true } : false}
                className="w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.id || index}>

                        <div className="relative flex h-80 w-full items-center overflow-hidden bg-[#061336] sm:h-95 md:h-110 lg:h-145">
                            {/* Background Image */}
                            {slide.image && (
                                <Image
                                    src={slide.image}
                                    alt={slide.title || "TechMarket banner"}
                                    className="absolute inset-0 h-full w-full object-cover object-center"
                                />
                            )}

                            {/* Desktop Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-r from-[#061336]/95 via-[#061336]/75 to-[#061336]/20" />

                            {/* Mobile Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-[#061336]/85 via-[#061336]/30 to-[#061336]/20 sm:hidden" />

                            {/* Content */}
                            <motion.div
                                key={activeSlide}
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.25,
                                        },
                                    },
                                }}
                                className="relative z-10 w-full px-5 py-8 sm:px-8 md:px-12 lg:px-16"
                            >
                                <div className="max-w-2xl">
                                    <motion.h2
                                        variants={{
                                            hidden: { opacity: 0, y: 40 },
                                            visible: {
                                                opacity: 1,
                                                y: 0,
                                                transition: { duration: 0.7, ease: "easeOut" },
                                            },
                                        }}
                                        className="max-w-xl text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"
                                    >
                                        {slide.title}
                                    </motion.h2>

                                    {slide.description && (
                                        <motion.p
                                            variants={{
                                                hidden: { opacity: 0, y: 25 },
                                                visible: {
                                                    opacity: 1,
                                                    y: 0,
                                                    transition: { duration: 0.7, ease: "easeOut" },
                                                },
                                            }}
                                            className="mt-3 max-w-lg text-xs font-medium leading-5 text-white/75 sm:mt-4 sm:text-sm sm:leading-6 md:text-base md:leading-7 lg:mt-5 lg:text-lg"
                                        >
                                            {slide.description}
                                        </motion.p>
                                    )}

                                    <motion.div
                                        variants={{
                                            hidden: { opacity: 0, y: 20, scale: 0.95 },
                                            visible: {
                                                opacity: 1,
                                                y: 0,
                                                scale: 1,
                                                transition: { duration: 0.6, ease: "easeOut" },
                                            },
                                        }}
                                        className="mt-5 sm:mt-7 lg:mt-9"
                                    >
                                        <Link
                                            to={slide?.link || "/shop"}
                                            className="inline-flex items-center bg-white gap-2 rounded-md hover:bg-linear-to-r from-[#015BFA] to-[#00D9D9] px-5 py-2.5 text-xs font-bold hover:text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-400/10 sm:px-7 sm:py-3 sm:text-sm lg:px-9"
                                        >
                                            Explore Now
                                            <MdArrowForward size={18} />
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.div>

                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Navigation Arrows */}
            {showArrows && slides.length > 1 && (
                <>
                    <Button
                        type="button"
                        icon={MdArrowBackIosNew}
                        className="carousel-prev absolute left-3 top-1/2 z-20 lg:flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-transparent text-[#55565a] transition hover:bg-transparent hover:text-[#015BFA] sm:left-5 hidden "
                        aria-label="Previous slide"
                    />

                    <Button
                        type="button"
                        icon={MdArrowForwardIos}
                        className="carousel-next absolute right-3 top-1/2 z-20 lg:flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-transparent text-[#55565a] transition hover:bg-transparent hover:text-[#015BFA] sm:right-5 hidden"
                        aria-label="Next slide"
                    />
                </>
            )}

        </div>
    );
};

export default Carousel;