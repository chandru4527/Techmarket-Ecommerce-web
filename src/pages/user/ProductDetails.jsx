import React, { useState, } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
  MdArrowBack, MdShoppingCart, MdFlashOn, MdFavoriteBorder, MdFavorite, MdShare, MdAdd, MdRemove, MdCheckCircle, MdLocalShipping, MdVerifiedUser, MdReplay, MdErrorOutline, MdKeyboardArrowDown, MdOutlineSecurity,
  MdInventory2
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import Image from "../../components/media/Image";
import ProductCard from "../../components/pages/ProductCard";

// hooks
import { useSingleProduct, useAllProducts } from "../../hooks/user/useShop";
import { useAddToCart } from "../../hooks/user/useCart";
import { useCurrentUser } from "../../hooks/useAuth";
import { useToggleWishlist, useWishlist } from "../../hooks/user/useWishlist";

// utils
import { formatCurrency } from "../../utils/formatters";
import toastify from "../../utils/toastify";

const ProductDetails = () => {

  const { slug } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useSingleProduct(slug);
  const { data: user, } = useCurrentUser();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { mutate: onToggle, isPending: isWishlisting } = useToggleWishlist();
  const { data: wishlistData } = useWishlist();

  const product = data?.result?.result || data?.result || data?.product || {};

  const { mutate: addToCart, isPending: isAdding } = useAddToCart();


  const wishlist = wishlistData?.result || [];

  const isWishlisted = wishlist.some(
    (item) => item._id === product?._id
  );


  const { data: relatedData, isLoading: relatedLoading } = useAllProducts(
    { category: product?.category?.slug || "" },
    { enabled: !!product?.category?.slug }
  );

  const originalPrice = Number(product?.price || 0);
  const discountedPrice = Number(product?.discountPrice || 0);

  const discount = discountedPrice > 0 && originalPrice > 0
    ? Math.round(((originalPrice - discountedPrice) / originalPrice) * 100)
    : 0;

  const finalPrice = discountedPrice > 0
    ? discountedPrice
    : originalPrice;

  const images = product?.images || [];
  const specifications = product?.specifications || {};

  const relatedProducts = relatedData?.pages
    ?.flatMap((page) => page?.result?.products || [])
    .filter((item) => item.slug !== product?.slug) || [];

  const [openSpec, setOpenSpec] = useState(
    Object.keys(specifications || {})[0] || ""
  );

  const handleQuantity = (type) => {
    if (type === "increase" && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }

    if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          url
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Share failed:", error);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
      } catch (error) {
        console.error("Copy failed:", error);
      }
    }
  };

  const handleAddToCart = () => {
    addToCart(
      {
        productId: product._id,
        quantity
      },
      {
        onSuccess: () => {
          toastify.success("Product added to cart successfully!");
        },
        onError: (error) => {
          toastify.error(user ? error?.response?.data?.message || "Failed to add product to cart." : "please login first");
        }
      }
    );
  };

  const handleBuyNow = () => {
    if (product.stock <= 0) {
      toastify.error("This product is out of stock!");
      return;
    }

    navigate("/checkout", {
      state: {
        buyNow: true,
        product,
        quantity,
      },
    });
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

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 h-5 w-32 animate-pulse rounded bg-gray-200" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="aspect-square animate-pulse rounded-xl bg-gray-200 sm:aspect-4/3" />
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-20 w-20 animate-pulse rounded-lg bg-gray-200"
                />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-gray-200" />

            <div className="h-10 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200" />

            <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200" />
            <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200" />
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />
          <div className="h-32 w-full animate-pulse rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <EmptyState
        icon={MdErrorOutline}
        title="Product Not Found"
        description={
          error?.response?.message ||
          "This product may have been removed or is currently unavailable."
        }
        variant="danger"
        size="lg"
        className="min-h-[60vh] rounded-none border-0"
        action={
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#015BFA] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#061336]"
          >
            <MdArrowBack size={18} />
            Back to Shop
          </Link>
        }
      />
    );
  }

  const paymentOffers = [
    {
      id: 1,
      type: "Bank Offer",
      title: "10% Instant Discount",
      description: "Get 10% instant discount up to ₹2,000 on selected HDFC Bank credit cards.",
      terms: "*Minimum transaction ₹5,000. T&C apply.",
      icon: MdVerifiedUser,
      color: "blue",
      bg: "bg-blue-50/50",
      border: "border-blue-100 hover:border-[#015BFA]/40",
      iconBg: "bg-[#015BFA]",
      text: "text-[#015BFA]"
    },
    {
      id: 2,
      type: "UPI Offer",
      title: "Get 5% Cashback",
      description: "Enjoy up to ₹500 cashback when you pay using any supported UPI app.",
      terms: "*Cashback subject to offer eligibility.",
      icon: MdFlashOn,
      color: "green",
      bg: "bg-green-50/50",
      border: "border-green-100 hover:border-green-300",
      iconBg: "bg-green-600",
      text: "text-green-600"
    },
    {
      id: 3,
      type: "EMI Offer",
      title: "No Cost EMI Available",
      description: "Buy now and pay later with easy no-cost EMI options for up to 6 months.",
      terms: "*Available on selected cards.",
      icon: MdShoppingCart,
      color: "purple",
      bg: "bg-purple-50/50",
      border: "border-purple-100 hover:border-purple-300",
      iconBg: "bg-purple-600",
      text: "text-purple-600"
    },
    {
      id: 4,
      type: "Special Offer",
      title: "Extra ₹300 Cashback",
      description: "Get additional cashback on your first purchase using selected digital wallets.",
      terms: "*First-time users only. T&C apply.",
      icon: MdFavoriteBorder,
      color: "orange",
      bg: "bg-orange-50/50",
      border: "border-orange-100 hover:border-orange-300",
      iconBg: "bg-orange-500",
      text: "text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen">

      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link to="/" className="transition hover:text-[#015BFA]">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="transition hover:text-[#015BFA]">
          Shop
        </Link>
        <span>/</span>
        <span className="font-medium text-[#061336]">
          {product.name}
        </span>
      </div>

      {/* Product Information */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">

        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">

            {discount > 0 && (
              <Badge appearance="solid" variant="primary" rounded="md" className="absolute top-3 left-3">
                {discount}% OFF
              </Badge>
            )}

            <button
              type="button"
              onClick={handleWishlist}
              className="absolute right-6 top-6 z-10 rounded-full bg-white p-2.5 text-[#061336] shadow-md transition hover:text-red-500 cursor-pointer"
              aria-label="Toggle wishlist"
            >
              {isWishlisted ? (
                <MdFavorite size={22} className="text-red-500" />
              ) : (
                <MdFavoriteBorder size={22} />
              )}
            </button>

            <div className="flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl bg-white p-4 sm:p-6 lg:p-8">
              <Image
                src={images[selectedImage]?.url}
                alt={images[selectedImage]?.alt || product.name}
                className="h-full w-full object-contain transition-transform duration-500"
              />
            </div>

          </div>

          {/* Image Thumbnails */}
          {images.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {images.map((image, index) => (
                <button
                  key={image._id || index}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`h-20 w-20 overflow-hidden rounded-md border-2 bg-white transition sm:h-24 sm:w-24 cursor-pointer
                     ${selectedImage === index
                      ? "border-[#015BFA]"
                      : "border-gray-200 hover:border-[#015BFA]/50"
                    }`}
                >
                  <Image
                    src={image.url}
                    alt={image.alt || product.name}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
        >
          {/* Brand and Category */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#015BFA]">
              {product.brand}
            </span>

            <span className="text-sm text-gray-400">
              {product.category?.name || "Electronics"}
            </span>
          </div>

          {/* Product Name */}
          <h1 className="text-xl font-bold leading-tight text-[#061336] md:text-2xl lg:text-3xl">
            {product.name}
          </h1>

          {/* Product Price */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-[#061336]">
              {formatCurrency(finalPrice)}
            </span>

            {discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {formatCurrency(product.price)}
                </span>

                <Badge variant="success" appearance="light" rounded="md" text={`Save ${discount} %`} />
              </>
            )}
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            {product.stock > 0 ? (
              <>
                <MdCheckCircle className="text-green-500" size={20} />
                <span className="text-sm font-semibold text-green-600">
                  In Stock
                </span>
                <span className="text-sm text-gray-400">
                  ({product.stock} available)
                </span>
              </>
            ) : (
              <>
                <MdErrorOutline className="text-red-500" size={20} />
                <span className="text-sm font-semibold text-red-500">
                  Out of Stock
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-5">
            <h3 className="mb-2 font-semibold text-[#061336]">
              Product Description
            </h3>

            <p className="text-sm leading-7 text-gray-500">
              {product.description}
            </p>
          </div>

          {/* Highlights */}
          {product.highlights?.length > 0 && (
            <div className="border-t border-gray-200 pt-5">
              <h3 className="mb-3 font-semibold text-[#061336]">
                Key Highlights
              </h3>

              <div className="space-y-2">
                {product.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <MdCheckCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-[#015BFA]"
                    />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warranty */}
          <div className="flex items-center gap-3 rounded-md border border-blue-100 bg-blue-50 p-4">
            <MdVerifiedUser size={25} className="shrink-0 text-[#015BFA]" />
            <div>
              <p className="text-sm font-semibold text-[#061336]">
                Warranty Included
              </p>
              <p className="text-xs text-gray-500">
                {product.warranty || "Warranty information unavailable"}
              </p>
            </div>
          </div>

          {/* Quantity */}
          <div className="border-t border-gray-200 pt-5">
            <p className="mb-3 text-sm font-semibold text-[#061336]">
              Quantity
            </p>

            <div className="flex items-center gap-4">
              <div className="flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white">
                <button
                  type="button"
                  onClick={() => handleQuantity("decrease")}
                  disabled={quantity <= 1}
                  className="p-3 text-[#061336] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40
                  cursor-pointer"
                >
                  <MdRemove size={18} />
                </button>

                <span className="min-w-10 text-center text-sm font-semibold text-[#061336]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => handleQuantity("increase")}
                  disabled={quantity >= product.stock}
                  className="p-3 text-[#061336] transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40
                  cursor-pointer"
                >
                  <MdAdd size={18} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 transition hover:border-[#015BFA] hover:text-[#015BFA] cursor-pointer"
              >
                <MdShare size={18} />
                Share
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <Button
              type="button"
              text="Add To Cart"
              loading={isAdding}
              loadingText="Adding..."
              icon={MdShoppingCart}
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#00D9D9] py-3.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            />

            <Button
              type="button"
              text="Buy Now"
              icon={MdFlashOn}
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#061336] py-3.5 text-sm font-semibold text-white transition hover:bg-[#0e377d] disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {/* Delivery Benefits */}
          <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-5 sm:grid-cols-4">
            <div className="flex items-center gap-2">
              <MdLocalShipping size={23} className="shrink-0 text-[#015BFA]" />
              <span className="text-xs font-medium text-gray-600">
                Secure Delivery
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MdVerifiedUser size={23} className="shrink-0 text-[#015BFA]" />
              <span className="text-xs font-medium text-gray-600">
                Genuine Product
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MdReplay size={23} className="shrink-0 text-[#015BFA]" />
              <span className="text-xs font-medium text-gray-600">
                Easy Returns
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MdOutlineSecurity size={23} className="shrink-0 text-[#015BFA]" />
              <span className="text-xs font-medium text-gray-600">
                Secure Payments
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bank & Payment Offers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-5 md:mt-8 lg:mt-12"
      >
        <div className="mb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#015BFA]">
            Exclusive Benefits
          </span>
          <h2 className="mt-1 text-xl font-bold text-[#061336] sm:text-2xl">
            Bank & Payment Offers
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Get more value with these special payment offers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {paymentOffers.map((offer) => {
            const Icon = offer.icon;

            return (
              <div
                key={offer.id}
                className={`rounded-md border ${offer.border} ${offer.bg} p-4 transition`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${offer.iconBg} text-white`}>
                    <Icon size={20} />
                  </div>

                  <div>
                    <span className={`text-xs font-semibold uppercase tracking-wide ${offer.text}`}>
                      {offer.type}
                    </span>

                    <h3 className="m font-bold text-[#061336]">
                      {offer.title}
                    </h3>


                  </div>
                </div>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {offer.description}
                </p>
                <p className="mt-2 text-xs font-medium text-gray-400">
                  {offer.terms}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-gray-400">
          Note: These are sample promotional offers for demonstration. Actual offers depend on payment provider eligibility.
        </p>
      </motion.div>

      {/* Technical Specifications */}
      {Object.keys(specifications).length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#015BFA]">
              Everything You Need to Know
            </span>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#061336] sm:text-3xl">
                  Technical Specifications
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Detailed information about product features and specifications.
                </p>
              </div>
              {/* <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-[#015BFA]">
                {Object.keys(specifications).length} Categories
              </span> */}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {Object.entries(specifications).map(([group, details], index) => {
              const isOpen = openSpec === group;

              return (
                <motion.div
                  key={group}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`overflow-hidden rounded-md border bg-white transition-all duration-300 ${isOpen
                    ? "border-blue-200 shadow-lg shadow-blue-50"
                    : "border-gray-200 shadow-sm hover:border-blue-200"
                    }`}
                >
                  {/* Category Header */}
                  <button
                    type="button"
                    onClick={() => setOpenSpec(isOpen ? "" : group)}
                    className="flex w-full items-center gap-4 p-3 text-left cursor-pointer"
                  >

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[#061336] sm:text-base">
                        {group}
                      </h3>
                      {/* <p className="mt-1 text-xs text-gray-400">
                        {Object.keys(details || {}).length} specifications
                      </p> */}
                    </div>

                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${isOpen
                      ? "rotate-180 text-[#015BFA]"
                      : " text-gray-500"
                      }`}>
                      <MdKeyboardArrowDown size={22} />
                    </div>
                  </button>

                  {/* Specification Details */}
                  {isOpen && (
                    <div className="border-t border-gray-100 bg-gray-50/50 px-5 py-2">
                      {Object.entries(details || {}).map(([key, value], rowIndex) => (
                        <div
                          key={key}
                          className={`flex flex-col gap-1 py-3 ${rowIndex !== Object.keys(details || {}).length - 1
                            ? "border-b border-dashed border-gray-200"
                            : ""
                            }`}
                        >
                          <span className="text-xs font-medium text-gray-400">
                            {key}
                          </span>
                          <span className="wrap-break-word text-sm font-semibold text-[#061336]">
                            {Array.isArray(value)
                              ? value.join(", ")
                              : typeof value === "object" && value !== null
                                ? JSON.stringify(value)
                                : String(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-gray-400">
            Product specifications are provided for reference. Features and configurations may vary depending on the product model.
          </p>
        </motion.section>
      )}

      {/* Related Products */}
      <section className="mt-5 md:mt-8 lg:mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#015BFA]">
              You May Also Like
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#061336] sm:text-3xl">
              Related Products
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Explore more products from the same category.
            </p>
          </div>

          <Link
            to={`/shop?category=${product.category?.slug}`}
            className="text-sm font-semibold text-[#015BFA] transition hover:text-[#061336]"
          >
            View All Products →
          </Link>
        </div>

        {relatedLoading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-md border border-gray-100 bg-white"
              >
                <div className="h-40 bg-gray-200 sm:h-52" />
                <div className="space-y-3 p-3">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-4 w-2/3 rounded bg-gray-200" />
                  <div className="h-5 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : relatedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item._id}
                product={item}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            variant="primary"
            icon={MdInventory2}
            title="No Related Products Found"
            description="We couldn't find any related products at the moment. Explore our shop to discover more products."
          />
        )}
      </section>

      {/* Back to Shop */}
      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#015BFA] transition hover:text-[#061336]"
        >
          <MdArrowBack size={18} />
          Continue Shopping
        </Link>
      </div>

    </div>
  );
};

export default ProductDetails;