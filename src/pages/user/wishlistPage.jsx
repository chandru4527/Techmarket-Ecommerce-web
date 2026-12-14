import React from "react";
import { Link } from "react-router-dom";
import { MdFavoriteBorder, MdOutlineShoppingBag, MdArrowForward } from "react-icons/md";

// Components
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import ProductCard from "../../components/pages/ProductCard";
import Loader from "../../components/Loader";

// Hooks
import { useWishlist } from "../../hooks/user/useWishlist";

const WishlistPage = () => {
  const { data: wishlistData, isLoading } = useWishlist();

  const wishlist = wishlistData?.result || [];

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">

        <Loader variant="bars" color="blue" size="lg" text="Loadind your favorites" />

      </div>
    )
  }

  return (
    <div className="space-y-5">

      {/* Header */}

      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 md:mb-8">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#061336] md:text-3xl lg:text-4xl">
            My{" "}
            <span className="bg-linear-to-r from-[#015BFA] to-[#00D9D9] bg-clip-text text-transparent">
              Favorites
            </span>
          </h2>
          <p className="mt-1 max-w-lg text-sm leading-6 text-gray-500 md:text-base">
            Explore your handpicked collection of favorite tech products.
          </p>
        </div>
      </div>

      {!isLoading && wishlist.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {wishlist.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              loading={isLoading} />
          ))}
        </div>
      )}

      {!isLoading && wishlist.length === 0 && (
        <EmptyState
          icon={MdFavoriteBorder}
          title="Your wishlist is empty"
          variant="primary"
          description="You haven't saved any products yet. Explore our collection and add your favorites!"
          action={
            <Link to="/shop">
              <Button icon={MdOutlineShoppingBag}>
                Explore Products
              </Button>
            </Link>
          }
        />
      )}


    </div>
  );
};

export default WishlistPage;