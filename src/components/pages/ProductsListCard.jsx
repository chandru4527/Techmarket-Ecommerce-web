import React from "react";
// icons
import { MdLocalOffer } from "react-icons/md";

// components
import Image from "../media/Image";

// utils
import { formatCurrency } from "../../utils/formatters";
import { Link } from "react-router-dom";

const ProductsListCard = ({ product }) => {

    const productLink = `/productdetail/${product._id || product.id}`;

    return (
        <div className="group flex items-center gap-4 rounded-md border border-gray-100 bg-white transition p-2
         hover:border-blue-600">
            <Link to={productLink}>
                <div className="flex shrink-0 items-center justify-center rounded-md bg-gray-50 ">
                    <Image
                        src={product?.image}
                        alt={product?.name}
                        className="h-25 w-25 object-cover transition duration-300 rounded-md"
                    />
                </div>
            </Link>

            <div className="min-w-0 flex-1">
                 <Link to={productLink}>
                <h3 className="line-clamp-1 text-sm font-semibold text-[#061336] sm:text-base hover:text-blue-600">
                    {product?.name}
                </h3>
                 </Link>

                <p className="mt-1 line-clamp-2 text-xs text-gray-500 sm:text-sm">
                    {product?.description}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2">

                    <span className="text-base font-bold text-[#015BFA] sm:text-lg">
                        {formatCurrency(product?.price || 0)}
                    </span>

                    {/* {product?.oldPrice > product?.price && (
                        <>
                            <span className="text-xs text-gray-400 line-through sm:text-sm">
                                {formatCurrency(product.oldPrice)}
                            </span>

                            <span className="flex items-center gap-1 rounded-md bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-600 sm:text-xs">
                                <MdLocalOffer size={13} />
                                {Math.round(
                                    ((product.oldPrice - product.price) / product.oldPrice) * 100
                                )}% OFF
                            </span>
                        </>
                    )} */}

                </div>
            </div>
        </div>
    );
};

export default ProductsListCard;