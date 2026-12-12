import React from "react";
import { Link } from "react-router-dom";

// components
import Image from "../media/Image";

// utils
import { formatCurrency } from "../../utils/formatters";

const ProductsListCard = ({ product = null, loading = false }) => {

    if (loading) {
        return (
            <div className="flex animate-pulse items-center gap-4 rounded-md border border-gray-100 bg-white p-2">
                <div className="h-25 w-25 shrink-0 rounded-md bg-gray-200" />

                <div className="min-w-0 flex-1 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-gray-200" />
                    <div className="space-y-2">
                        <div className="h-3 w-full rounded bg-gray-200" />
                        <div className="h-3 w-2/3 rounded bg-gray-200" />
                    </div>
                    <div className="h-3 w-20 rounded bg-gray-200" />
                </div>
            </div>
        );
    }

    if (!product) return null;

    const productLink = `/products/${product.slug}`;

    return (
        <div className="group flex items-center gap-4 rounded-md border border-gray-100 bg-white p-2 transition hover:border-blue-600">
            <Link to={productLink}>
                <div className="flex shrink-0 items-center justify-center rounded-md border border-gray-200">
                    <Image
                        src={product.images?.[0]?.url}
                        alt={product.images?.[0]?.alt || product.name}
                        className="h-25 w-25 rounded-md object-cover transition duration-300 "
                    />
                </div>
            </Link>

            <div className="min-w-0 flex-1">
                <Link to={productLink}>
                    <h3 className="line-clamp-1 text-sm font-semibold text-[#061336] transition-colors hover:text-blue-600 sm:text-base">
                        {product.name}
                    </h3>
                </Link>

                <p className="mt-1 line-clamp-2 text-xs text-gray-500 sm:text-sm">
                    {product.description}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#015BFA] sm:text-lg">
                        {formatCurrency(product.discountPrice || product.price || 0)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ProductsListCard;