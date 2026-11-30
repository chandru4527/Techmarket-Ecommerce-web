import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

    if (!slides.length) return null;

    return (
        <div className="group relative w-full overflow-hidden rounded-md">

            <Swiper
                modules={[Autoplay, Navigation, Pagination, EffectFade]}
                effect={effect}
                loop={slides.length > 1}
                speed={700}
                autoplay={autoplay ? { delay, disableOnInteraction: false, } : false}
                navigation={
                    showArrows
                        ? {
                            prevEl: ".carousel-prev",
                            nextEl: ".carousel-next"
                        }
                        : false
                }
                pagination={
                    showDots
                        ? {
                            clickable: true
                        }
                        : false
                }
                className="w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.id || index}>

                        <div className="relative flex min-h-80 items-center overflow-hidden bg-[#061336] sm:min-h-95 md:min-h-110 lg:min-h-145">

                            {/* Background Image */}
                            {slide.image && (
                                <Image
                                    src={slide.image}
                                    alt={slide.title}
                                    className="absolute inset-0 h-full w-full object-cover object-center"
                                />
                            )}

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-r from-[#061336]/95 via-[#061336]/75 to-[#061336]/10 sm:via-[#061336]/65 sm:to-transparent" />

                            {/* Mobile Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-[#061336]/60 via-transparent to-[#061336]/10 sm:hidden" />

                            {/* Content */}
                            <motion.div
                                key={activeSlide}
                                initial="hidden"
                                animate="visible"
                                className="relative z-10 w-full max-w-3xl px-5 py-8 sm:px-8 md:px-12 lg:px-16 lg:py-14"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            delayChildren: 0.3,
                                            staggerChildren: 0.3
                                        }
                                    }
                                }}
                            >


                                {/* Title */}
                                <motion.h2
                                    variants={textVariants}
                                    className="mt-4 max-w-xl text-3xl font-black leading-[1.15] tracking-tight text-white  md:text-4xl lg:text-6xl lg:leading-[1.1]"
                                >
                                    {slide.title}
                                </motion.h2>

                                {/* Description */}
                                {slide.description && (
                                    <motion.p
                                        variants={textVariants}
                                        className="mt-5 max-w-md text-sm font-medium leading-7 text-white/75 sm:text-base sm:leading-8 lg:text-lg"
                                    >
                                        {slide.description}
                                    </motion.p>
                                )}

                                {/* Button */}
                                <motion.div
                                    variants={{
                                        hidden: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                                duration: 1,
                                                ease: "easeOut"
                                            }
                                        }
                                    }}
                                    className="mt-7 sm:mt-9"
                                >
                                    <Button
                                        icon={MdArrowForward}
                                        iconPosition="end"
                                        text="Explore Now"
                                        className="rounded-md px-6 py-2 text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-600/40 sm:px-8 md:py-3"
                                        onClick={() => navigate("/shop")}
                                    />
                                </motion.div>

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