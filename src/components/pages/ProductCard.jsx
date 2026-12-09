import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Heart, Share2, ShoppingCart } from "lucide-react";
import Image from "../media/Image";
import Button from "../Button";
import { formatCurrency } from "../../utils/formatters";

const ProductCard = ({ product, onAddToCart, onToggleWishlist, onShare }) => {
    const discount = product.discountPrice
        ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
        : 0;

    const productLink = `/products/${product.slug}`;

    const handleShare = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        const url = window.location.origin + productLink;

        if (onShare) {
            onShare(product);
            return;
        }

        if (navigator.share) {
            try {
                await navigator.share({ title: product.name, url });
            } catch (error) {
                if (error.name !== "AbortError") console.error("Share failed:", error);
            }
        } else {
            try {
                await navigator.clipboard.writeText(url);
            } catch (error) {
                console.error("Copy failed:", error);
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative w-full overflow-hidden rounded-md border border-gray-100 bg-white shadow-md transition-all duration-300 hover:border-[#015BFA]/20 hover:shadow-xl"
        >
            <div className=" overflow-hidden">
                <Link to={productLink}>
                    <Image
                        src={product.images?.[0]?.url}
                        alt={product.images?.[0]?.alt || product.name}
                        className="h-40 overflow-hidden object-cover transition-transform duration-500 group-hover:scale-105 sm:h-48 md:h-52 lg:h-54"
                    />
                </Link>

                {discount > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-md bg-[#015BFA] px-2.5 py-1 text-xs font-bold text-white">
                        -{discount}%
                    </span>
                )}

                <div className="absolute right-3 top-4 z-10 flex translate-x-0 flex-col gap-2 opacity-100 transition-all duration-300 lg:translate-x-10 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
                    <Button
                        type="button"
                        variant="normal"
                        icon={Heart}
                        onClick={() => onToggleWishlist?.(product)}
                        aria-label="Add to wishlist"
                        className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:text-red-500 ${product.isWishlisted ? "text-red-500" : "text-[#061336]"
                            }`}
                    />

                    <Button
                        type="button"
                        variant="normal"
                        icon={Share2}
                        onClick={handleShare}
                        aria-label="Share product"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#061336] shadow-md transition hover:text-green-500"
                    />
                </div>

                <div className="absolute w-full bottom-3 z-10 hidden translate-y-full items-end justify-center opacity-0 transition-all duration-500 lg:flex lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <Button
                        type="button"
                        text="Add To Cart"
                        icon={ShoppingCart}
                        onClick={() => onAddToCart?.(product)}
                        className="flex w-[90%] items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                    />
                </div>
            </div>

            <div className="px-2 pb-2 pt-2">
                <p className="mb-1 text-xs font-medium text-gray-400">
                    {product.category?.name || product.category || "Uncategorized"}
                </p>

                <Link to={productLink}>
                    <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-[#061336] transition-colors hover:text-[#015BFA] sm:text-base">
                        {product.name}
                    </h3>
                </Link>

                <p className="mt-1 line-clamp-2 text-xs font-medium text-gray-400">
                    {product.description}
                </p>

                <div className="mt-2 flex items-center gap-2">
                    <span className="font-bold text-[#061336]">
                        {formatCurrency(product.discountPrice || product.price)}
                    </span>

                    {discount > 0 && (
                        <span className="text-xs text-gray-400 line-through">
                            {formatCurrency(product.price)}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;