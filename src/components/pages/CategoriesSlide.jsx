import React from "react";
import { Link } from "react-router-dom";

// icons
import {
    Laptop, Smartphone, Headphones, Watch, Gamepad2, Camera, Keyboard, Mouse, Monitor, Speaker, Tablet, Printer,
    HardDrive, Tv, Cable, ArrowUpRight,
} from "lucide-react";

const CategoriesSlide = () => {

    const categories = [
        { id: 1, name: "Laptops", icon: Laptop, slug: "laptops" },
        { id: 2, name: "Mobiles", icon: Smartphone, slug: "mobiles" },
        { id: 3, name: "Headphones", icon: Headphones, slug: "headphones" },
        { id: 4, name: "Smart Watches", icon: Watch, slug: "smart-watches" },
        { id: 5, name: "Gaming", icon: Gamepad2, slug: "gaming" },
        // { id: 6, name: "Cameras", icon: Camera, slug: "cameras" },
        { id: 7, name: "Keyboards", icon: Keyboard, slug: "keyboards" },
        { id: 8, name: "Mouse", icon: Mouse, slug: "mouse" },
        { id: 9, name: "Monitors", icon: Monitor, slug: "monitors" },
        { id: 10, name: "Speakers", icon: Speaker, slug: "speakers" },
        { id: 11, name: "Tablets", icon: Tablet, slug: "tablets" },
        { id: 12, name: "Printers", icon: Printer, slug: "printers" },
        { id: 13, name: "Storage", icon: HardDrive, slug: "storage" },
        { id: 14, name: "Televisions", icon: Tv, slug: "televisions" },
        { id: 15, name: "Accessories", icon: Cable, slug: "accessories" },
    ];

    const duplicatedCategories = [...categories, ...categories];

    return (
        <section className="overflow-hidden py-2 md:py-5">

            <div className="category-marquee">
                <div className="category-track">
                    {duplicatedCategories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={`${category.id}-${index}`}
                                to={`/shop?category=${category.slug}`}
                                className="group flex w-30 shrink-0 flex-col items-center gap-3 md:w-34"
                            >
                                {/* Icon Circle */}
                                <div className="relative flex h-22 w-22 items-center justify-center rounded-full border border-gray-100 bg-gray-50 transition-all duration-300 group-hover:border-[#015BFA]/30 group-hover:bg-[#015BFA]/5 group-hover:shadow-lg md:h-28 md:w-28">
                                    <Icon
                                        size={32}
                                        strokeWidth={1.5}
                                        className="text-[#061336] transition-all duration-300 group-hover:scale-110 group-hover:text-[#015BFA]"
                                    />

                                    <span className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#015BFA] opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                                        <ArrowUpRight size={17} />
                                    </span>
                                </div>

                                {/* Category Name */}
                                <span className="text-center text-sm font-semibold text-[#061336] transition-colors duration-300 group-hover:text-[#015BFA]">
                                    {category.name}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>

        </section>
    );
};

export default CategoriesSlide;