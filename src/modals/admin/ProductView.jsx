import React, { useState } from "react";

// Icons
import {
    MdInventory2, MdCategory, MdStar, MdCheckCircle, MdCancel, MdVerified, MdImage, MdSell, MdOutlineShoppingCart,
    MdTag, MdColorLens, MdBluetooth, MdBatteryChargingFull, MdSecurity, MdCalendarToday, MdUpdate,
} from "react-icons/md";

// Components
import Badge from "../../components/Badge";
import Image from "../../components/media/Image";
import EmptyState from "../../components/EmptyState";
import Container from "../../components/Container";

// Utils
import { formatCurrency, formatDate } from "../../utils/formatters";

const ProductView = ({ product = null }) => {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!product) {
        return (
            <EmptyState
                icon={MdInventory2}
                size="md"
                variant="minimal"
                title="Product Not Found"
                description="No product information is available to display."
            />
        );
    }

    const {
        name, slug, description, category, brand, price = 0, discountPrice, images = [], stock = 0,
        warranty, isActive, isFeatured, tags = [], highlights = [], specifications = {}, createdAt, updatedAt,
    } = product;

    const categoryName = category?.name || "Uncategorized";

    const validImages = Array.isArray(images) ? images : [];
    const validTags = Array.isArray(tags) ? tags : [];
    const validHighlights = Array.isArray(highlights) ? highlights : [];

    const validSpecifications =
        specifications && typeof specifications === "object" && !Array.isArray(specifications)
            ? specifications
            : {};

    const discountPercentage =
        discountPrice > 0 && discountPrice < price
            ? Math.round(((price - discountPrice) / price) * 100)
            : 0;

    const sellingPrice = discountPercentage > 0 ? discountPrice : price;

    const specificationIcons = {
        brand: MdVerified,
        color: MdColorLens,
        connectivity: MdBluetooth,
        battery: MdBatteryChargingFull,
        batterylife: MdBatteryChargingFull,
        warranty: MdSecurity,
        processor: MdInventory2,
        display: MdImage,
        refreshRate: MdUpdate,
    };

    const formatLabel = (value) =>
        String(value)
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/[_-]/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

    const getSpecificationIcon = (label) => {
        const normalizedLabel = String(label)
            .toLowerCase()
            .replace(/[^a-z]/g, "");

        return specificationIcons[normalizedLabel] || MdCheckCircle;
    };

    const formatSpecificationValue = (value) => {
        if (Array.isArray(value)) {
            return value.join(", ");
        }

        if (typeof value === "boolean") {
            return value ? "Yes" : "No";
        }

        if (value === null || value === undefined || value === "") {
            return "N/A";
        }

        if (typeof value === "object") {
            return JSON.stringify(value);
        }

        return String(value);
    };

    return (
        <div className="space-y-5">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        {name}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-gray-500">
                        <span>{brand || "Unknown Brand"}</span>
                        <span className="text-gray-300">|</span>
                        <span className="text-[#015BFA]">{categoryName}</span>
                        <span className="text-gray-300">|</span>
                        <span className="break-all text-xs text-gray-500">
                            Slug: {slug || "N/A"}
                        </span>
                    </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <Badge
                        variant={isActive ? "success" : "danger"}
                        text={isActive ? "Active" : "Inactive"}
                    />

                    {isFeatured && (
                        <Badge variant="primary" text="Featured" />
                    )}
                </div>
            </div>

            {/* Images and Pricing */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                {/* Images */}
                <div className="space-y-3">
                    <Container className="relative flex h-72 items-center justify-center overflow-hidden rounded-md border border-gray-200 p-0 sm:h-80 lg:h-96">
                        {validImages.length > 0 ? (
                            <>
                                <Image
                                    src={validImages[selectedImage]?.url}
                                    alt={validImages[selectedImage]?.alt || name}
                                    wrapperClassName="flex h-full w-full items-center justify-center"
                                    className="h-full w-full object-contain"
                                />

                                {discountPercentage > 0 && (
                                    <Badge
                                        rounded="md"
                                        className="absolute left-4 top-4 bg-red-500 px-3 py-1 text-xs font-bold text-white"
                                    >
                                        {discountPercentage}% OFF
                                    </Badge>
                                )}
                            </>
                        ) : (
                            <EmptyState
                                icon={MdImage}
                                variant="minimal"
                                size="sm"
                                title="No Product Image"
                                description="No images are available for this product."
                            />
                        )}
                    </Container>

                    {validImages.length > 0 && (
                        <div className="grid grid-cols-4 gap-2 sm:gap-3">
                            {validImages.map((image, index) => (
                                <button
                                    type="button"
                                    key={image._id || image.url || index}
                                    onClick={() => setSelectedImage(index)}
                                    aria-label={`View product image ${index + 1}`}
                                    aria-pressed={selectedImage === index}
                                    className={`flex h-20 items-center justify-center overflow-hidden rounded-md border-2 bg-gray-50 transition sm:h-24 ${selectedImage === index
                                        ? "border-[#015BFA]"
                                        : "border-gray-200 hover:border-[#015BFA]"
                                        }`}
                                >
                                    <Image
                                        src={image.url}
                                        alt={image.alt || `${name} ${index + 1}`}
                                        wrapperClassName="flex h-full w-full items-center justify-center"
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Pricing */}
                <div className="space-y-5">

                    <Container className="p-5 shadow-none sm:p-6">
                        <p className="text-sm font-bold text-gray-500">
                            Selling Price
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3">
                            <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                {formatCurrency(sellingPrice)}
                            </h3>

                            {discountPercentage > 0 && (
                                <span className="text-base text-gray-400 line-through">
                                    {formatCurrency(price)}
                                </span>
                            )}
                        </div>

                        {discountPercentage > 0 && (
                            <p className="mt-2 text-sm font-medium text-green-600">
                                You save {formatCurrency(price - discountPrice)} ({discountPercentage}% off)
                            </p>
                        )}

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="rounded-md bg-gray-50 p-3">
                                <div className="flex items-center gap-1.5 text-xs text-blue-500">
                                    <MdInventory2 className="text-base" />
                                    Stock
                                </div>

                                <p className="mt-1 text-lg font-bold text-gray-900">
                                    {stock}
                                    <span className="ml-1 text-xs font-normal text-gray-500">
                                        {stock > 0 ? "Units available" : "Out of stock"}
                                    </span>
                                </p>
                            </div>

                            <div className="rounded-md bg-gray-50 p-3">
                                <div className="flex items-center gap-1.5 text-xs text-green-500">
                                    <MdSecurity className="text-base" />
                                    Warranty
                                </div>

                                <p className="mt-1 text-sm font-bold text-gray-900">
                                    {warranty || "No Warranty"}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                            <div>
                                <p className="text-xs text-gray-400">Category</p>
                                <p className="mt-1 text-sm font-semibold text-gray-800">
                                    {categoryName}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400">Brand</p>
                                <p className="mt-1 text-sm font-semibold text-gray-800">
                                    {brand || "N/A"}
                                </p>
                            </div>
                        </div>
                    </Container>

                    {/* Product Status */}
                    <Container className="p-5 shadow-none sm:p-6">
                        <h3 className="mb-4 font-semibold text-gray-900">
                            Product Status
                        </h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    {isActive ? (
                                        <MdCheckCircle className="text-xl text-green-600" />
                                    ) : (
                                        <MdCancel className="text-xl text-red-500" />
                                    )}

                                    <span className="text-sm text-gray-700">
                                        Availability
                                    </span>
                                </div>

                                <span className={`text-sm font-semibold ${isActive ? "text-green-600" : "text-red-500"}`}>
                                    {isActive ? "Yes" : "No"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <MdVerified className="text-xl text-[#015BFA]" />
                                    <span className="text-sm text-gray-700">
                                        Featured Product
                                    </span>
                                </div>

                                <span className="text-sm font-semibold text-gray-700">
                                    {isFeatured ? "Yes" : "No"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <MdOutlineShoppingCart className="text-xl text-gray-500" />
                                    <span className="text-sm text-gray-700">
                                        Inventory Status
                                    </span>
                                </div>

                                <span className={`text-sm font-semibold ${stock > 0 ? "text-green-600" : "text-red-500"}`}>
                                    {stock > 0 ? "In Stock" : "Out of Stock"}
                                </span>
                            </div>
                        </div>
                    </Container>
                </div>
            </div>

            {/* Product Information */}
            <Container className="p-0 shadow-none">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                    <MdCategory className="text-xl text-[#015BFA]" />
                    Product Information
                </h3>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Category
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-700">
                            {categoryName}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Sub Category
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-700">
                            {product.subCategory || "N/A"}
                        </p>
                    </div>

                    <div className="col-span-full">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Description
                        </p>
                        <p className="mt-1 whitespace-pre-line text-justify text-sm leading-7 text-gray-700">
                            {description || "No description available."}
                        </p>
                    </div>
                </div>
            </Container>

            {/* Specifications */}
            <Container className="p-0 shadow-none">
                <div className="mb-5">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                        <MdSell className="text-xl text-[#015BFA]" />
                        Specifications
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                        Detailed technical information about this product.
                    </p>
                </div>

                {Object.keys(validSpecifications).length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        {Object.entries(validSpecifications).map(([group, details]) => {
                            const entries =
                                details &&
                                    typeof details === "object" &&
                                    !Array.isArray(details)
                                    ? Object.entries(details)
                                    : [[group, details]];

                            if (!entries.length) return null;

                            return (
                                <div
                                    key={group}
                                    className="overflow-hidden rounded-md border border-gray-200"
                                >
                                    <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                                        <h4 className="text-sm font-bold text-[#061336]">
                                            {formatLabel(group)}
                                        </h4>
                                    </div>

                                    <div className="divide-y divide-gray-100 px-4">
                                        {entries.map(([label, value]) => {
                                            const Icon = getSpecificationIcon(label);

                                            return (
                                                <div
                                                    key={label}
                                                    className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-2 sm:items-center sm:gap-4"
                                                >
                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <Icon className="shrink-0 text-base text-[#015BFA]" />
                                                        <span>{formatLabel(label)}</span>
                                                    </div>

                                                    <p className="wrap-break-word text-sm font-semibold text-gray-800 sm:text-right">
                                                        {formatSpecificationValue(value)}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <EmptyState
                        icon={MdSell}
                        size="sm"
                        variant="minimal"
                        title="No Specifications"
                        description="No technical specifications are available for this product."
                    />
                )}
            </Container>

            {/* Highlights and Tags */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                {/* Highlights */}
                <Container className="p-0 shadow-none">
                    <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                        <MdStar className="text-xl text-[#015BFA]" />
                        Product Highlights
                    </h3>

                    {validHighlights.length > 0 ? (
                        <ul className="space-y-3">
                            {validHighlights.map((highlight, index) => (
                                <li
                                    key={`${highlight}-${index}`}
                                    className="flex items-start gap-2 text-sm leading-6 text-gray-700"
                                >
                                    <MdCheckCircle className="mt-1 shrink-0 text-green-600" />
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500">
                            No highlights available.
                        </p>
                    )}
                </Container>

                {/* Tags */}
                <Container className="p-5 shadow-none sm:p-6">
                    <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                        <MdTag className="text-xl text-[#015BFA]" />
                        Product Tags
                    </h3>

                    {validTags.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {validTags.map((tag, index) => (
                                <span
                                    key={`${tag}-${index}`}
                                    className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">
                            No tags available.
                        </p>
                    )}
                </Container>
            </div>

            {/* Timestamps */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Container className="flex items-center gap-3 p-4 shadow-none">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#015BFA]">
                        <MdCalendarToday className="text-xl" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">Created At</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            {createdAt ? formatDate(createdAt) : "N/A"}
                        </p>
                    </div>
                </Container>

                <Container className="flex items-center gap-3 p-4 shadow-none">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <MdUpdate className="text-xl" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">Last Updated</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                            {updatedAt ? formatDate(updatedAt) : "N/A"}
                        </p>
                    </div>
                </Container>
            </div>
        </div>
    );
};

export default ProductView;