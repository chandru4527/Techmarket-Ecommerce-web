import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// icons
import { Heart, Share2, ShoppingCart } from "lucide-react";

// components
import Image from "../media/Image";
import Button from "../Button";

// hooks
import { useAddToCart } from "../../hooks/user/useCart";
import { useWishlist, useToggleWishlist } from "../../hooks/user/useWishlist";
import { useCurrentUser } from "../../hooks/useAuth";

// utils
import { formatCurrency } from "../../utils/formatters";
import toastify from "../../utils/toastify";

const ProductCard = ({ product = null, loading = false }) => {

    const { data: user } = useCurrentUser();
    const { mutate: addToCart, isPending: isAdding } = useAddToCart();
    const { mutate: onToggle, isPending: isWishlisting } = useToggleWishlist();
    const { data: wishlistData } = useWishlist();

    if (loading) {
        return (
            <div className="w-full overflow-hidden rounded-md border border-gray-100 bg-white shadow-md">
                <div className="aspect-square h-55 w-full animate-pulse bg-gray-200" />
                <div className="space-y-3 px-2 pb-3 pt-3">
                    <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
                    <div className="mt-3 flex items-center gap-2">
                        <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                        <div className="h-4 w-16 animate-pulse rounded bg-gray-100" />
                    </div>
                </div>
            </div>
        );
    }

    const wishlist = wishlistData?.result || [];

    const isWishlisted = wishlist.some(
        (item) => item._id === product._id
    );

    const discount = product?.discountPrice
        ? Math.round(((product?.price - product?.discountPrice) / product?.price) * 100)
        : 0;

    const productLink = `/products/${product?.slug}`;
    const isOutOfStock = product?.stock <= 0;

    const handleShare = async () => {
        if (!navigator.share) {
            toastify.error("Your browser does not support system sharing.");
            return;
        }

        try {
            await navigator.share({
                title: product.name,
                text: `Check out ${product.name} on TechMarket!`,
                url: `${window.location.origin}/products/${product.slug}`
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Share error:", error);
                toastify.error(error.message || "Unable to share product.");
            }
        }
    };

    const handleAddToCart = () => {
        if (isOutOfStock || isAdding) return;

        addToCart(
            {
                productId: product._id,
                quantity: 1
            },
            {
                onSuccess: () => {
                    toastify.success("Product added to cart successfully!");
                },
                onError: (error) => {
                    toastify.error(
                        user ? error?.response?.data?.message || "Failed to add product to cart." : "Please log in to add items to your cart."
                    );
                }
            }
        );
    };

    const handleWishlist = () => {
        if (!user) {
            toastify.error("Please login first to add products to your wishlist.");
            return;
        }

        if (isWishlisting) return;

        onToggle(product._id, {
            onSuccess: (data) => {
                toastify.success(data.message);
            },
            onError: (error) => {
                toastify.error(
                    error?.response?.data?.message || "Failed to update wishlist."
                );
            }
        });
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
                        className=" overflow-hidden object-cover transition-transform duration-500 group-hover:scale-105 aspect-square h-55"
                    />
                </Link>

                {discount > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-md bg-[#015BFA] px-2.5 py-1 text-xs font-bold text-white">
                        -{discount}%
                    </span>
                )}

                {isOutOfStock && (
                    <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                        Out of Stock
                    </span>
                )}

                <div className="absolute right-3 top-4 z-10 flex translate-x-0 flex-col gap-2 opacity-100 transition-all duration-300 lg:translate-x-10 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
                    <Button
                        type="button"
                        variant="normal"
                        icon={Heart}
                        onClick={handleWishlist}
                        disabled={isWishlisting}
                        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                        className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:text-red-500 ${isWishlisted ? "text-red-500 [&_svg]:fill-red-500" : "text-[#061336]"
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

                <div className="absolute hidden bottom-3 z-10 lg:flex w-full items-end justify-center px-2 opacity-100 transition-all duration-500 lg:translate-y-full lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <Button
                        type="button"
                        text={isOutOfStock ? "Out of Stock" : isAdding ? "Adding..." : "Add To Cart"}
                        icon={ShoppingCart}
                        onClick={handleAddToCart}
                        disabled={isOutOfStock || isAdding}
                        className="flex w-full items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] py-2 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                    />
                </div>
            </div>

            <div className="px-2 pb-2 pt-2">
                <p className="mb-1 text-xs font-medium text-gray-400">
                    {product?.category?.name || "Uncategorized"}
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