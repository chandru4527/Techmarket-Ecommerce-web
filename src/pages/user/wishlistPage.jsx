import React from "react";
import { Link } from "react-router-dom";
import { MdFavoriteBorder, MdOutlineShoppingBag, MdArrowForward } from "react-icons/md";

// Components
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import ProductCard from "../../components/pages/ProductCard";

// Hooks
// import { getWishlist } from "../../hooks/user/useWishlist";

const WishlistPage = () => {
  // const { data, isLoading, isError } = getWishlist();

  // const products =
  //   data?.data?.products || data?.products || [];

  return (
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#015BFA]">
              <MdFavoriteBorder size={18} />
              Saved Items
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#061336] sm:text-3xl">
              My Wishlist
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Your favorite products, all in one place.
            </p>
          </div>
        </div>

        {/* Loading */}
        {/* {isLoading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[...Array(10)].map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-md bg-gray-100"
              />
            ))}
          </div>
        )} */}

        {/* Error */}
        {/* {isError && (
          <EmptyState
            icon={MdFavoriteBorder}
            title="Unable to load wishlist"
            description="Something went wrong while loading your wishlist. Please try again."
          />
        )} */}

        {/* Empty */}
        {/* {!isLoading && !isError && products.length === 0 && (
          <EmptyState
            icon={MdFavoriteBorder}
            title="Your wishlist is empty"
            description="Save your favorite gadgets here and come back whenever you're ready."
            actionText="Explore Products"
            actionLink="/shop"
          />
        )} */}

        {/* Products */}
        {/* {!isLoading && !isError && products.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((item) => (
              <ProductCard
                key={item.product?._id || item._id}
                product={item.product || item}
              />
            ))}
          </div>
        )} */}
      </div>
  );
};

export default WishlistPage;