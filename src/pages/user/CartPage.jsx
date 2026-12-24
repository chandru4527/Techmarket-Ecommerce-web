import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

// icons
import {
  MdShoppingCart, MdAdd, MdRemove, MdDeleteOutline, MdArrowBack, MdShoppingBag,
  MdLocalShipping, MdSecurity, MdClose,
  MdPerson
} from "react-icons/md";
import { toast } from "react-toastify";

// Components
import Button from "../../components/Button";
import Image from "../../components/media/Image";
import EmptyState from "../../components/EmptyState";

// Hooks
import { useCart, useRemoveFromCart, useUpdateCartQuantity, useClearCart } from "../../hooks/user/useCart";
import { useCurrentUser } from "../../hooks/useAuth";

// Utils
import { formatCurrency } from "../../utils/formatters";

// store
import useModalStore from "../../store/useModalStore";
import Confirmation from "../../modals/Confirmation";

const CartPage = () => {

  const navigate = useNavigate();

  const { openModal, closeModal, setActionLoading } = useModalStore();

  const { data: user, } = useCurrentUser();

  if (!user) {
    return (
      <EmptyState
        icon={MdPerson}
        title="Login Reuired"
        description="Plase login to add to cart use"
        variant="primary"
        action={
          <Button
            onClick={() => navigate("/login")}
            text="Login"
            className="rounded-md bg-blue-600 px-6 py-2! text-sm font-semibold text-white transition hover:bg-blue-700"
          />
        }
      />
    )
  }

  const { data: cart, isLoading, isError, error,refetch } = useCart();
  const removeMutation = useRemoveFromCart();
  const updateMutation = useUpdateCartQuantity();
  const { mutate: clearCart, isPending: isClearing } = useClearCart();

  const cartItems = cart?.items || [];

  const validItems = cartItems.filter(item => item.product);

  const getPrice = (product) => {
    return product.discountPrice || product.price;
  };

  const subtotal = validItems.reduce(
    (total, item) => total + getPrice(item.product) * item.quantity,
    0
  );

  const originalTotal = validItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const totalSavings = originalTotal - subtotal;
  const totalItems = validItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleQuantityChange = (item, quantity) => {
    const product = item.product;

    if (quantity < 1) return;

    if (quantity > product.stock) {
      toast.warning(`Only ${product.stock} items available.`);
      return;
    }

    updateMutation.mutate(
      {
        id: product._id,
        quantity
      },
      {
        onError: (error) => {
          toast.error(
            error?.response?.data?.message ||
            "Unable to update quantity."
          );
        }
      }
    );
  };

  const handleRemove = (productId) => {
    removeMutation.mutate(productId, {
      onSuccess: () => toast.success("Product removed from cart."),
      onError: (error) => {
        toast.error(
          error?.response?.data?.message ||
          "Unable to remove product."
        );
      }
    });
  };

  const handleClearCart = () => {
    openModal({
      title: "Clear Cart",
      icon: MdShoppingBag,
      content: (
        <Confirmation
          icon={MdShoppingBag}
          variant="primary"
          title="Clear Cart"
          message="Are you sure you want to remove all products from your cart? This action cannot be undone."
        />
      ),
      size: "md",
      action: {
        label: "Clear Cart",
        loadingText: "Clearing...",
        onClick: () => {
          setActionLoading(true);

          clearCart(undefined, {
            onSuccess: () => {
              toast.success("Cart cleared successfully.");
              closeModal();
            },
            onError: (error) => {
              setActionLoading(false);
              toast.error(
                error?.response?.data?.message ||
                "Unable to clear cart. Please try again."
              );
            },
          });
        },
      },
    });
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-360 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {[1, 2, 3].map(item => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-gray-100 p-5"
              >
                <div className="h-28 w-28 animate-pulse rounded-lg bg-gray-100" />
                <div className="flex-1 space-y-3 py-2">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-gray-100" />
                  <div className="h-8 w-28 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
          <div className="h-72 animate-pulse rounded-xl bg-gray-100" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        title="Unable to Load Cart"
        description={"Something went wrong while fetching your cart."}
        variant="danger"
        size="lg"
        // className="min-h-[50vh]"
        action={
          <Button
            onClick={() => refetch}
            text="Try Again"
            className="rounded-md bg-blue-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          />
        }
      />
    );
  }

  if (validItems.length === 0) {
    return (
      <div className="mx-auto max-w-360 px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState
          icon={MdShoppingCart}
          title="Your Cart is Empty"
          description="Looks like you haven't added anything to your cart yet. Explore our products and find something you love."
          variant="minimal"
          size="lg"
          className="min-h-[55vh]"
          action={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-md bg-[#015BFA] px-6 py-2.5 text-sm font-semibold text-white transition] hover:bg-blue-700"
            >
              <MdShoppingBag size={19} />
              Continue Shopping
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Page Heading */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#015BFA]">
            Your Shopping Bag
          </span>
          <h1 className="mt-1 text-2xl font-bold text-[#061336] sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <Button
          onClick={handleClearCart}
          disabled={isClearing}
          variant="transparent"
          text="Clear Cart"
          loadingText="Clearing..."
          loading={isClearing}
          icon={MdDeleteOutline}
          className="inline-flex items-center gap-2 rounded-md border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
        />
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-5">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {validItems.map((item, index) => {
            const product = item.product;
            const price = getPrice(product);
            const hasDiscount =
              product.discountPrice &&
              product.discountPrice < product.price;

            return (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08
                }}
                className="rounded-md border border-gray-100 bg-white p-2 transition hover:border-blue-100 sm:p-4"
              >
                <div className="flex flex-row gap-3 sm:gap-4">
                  {/* Product Image */}
                  <Link
                    to={`/products/${product.slug}`}
                    className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-50 sm:h-32 sm:w-32"
                  >
                    <Image
                      src={product.images?.[0]?.url}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#015BFA] sm:text-xs">
                            {product.brand}
                          </p>

                          <Link
                            to={`/products/${product.slug}`}
                            className="mt-1 line-clamp-2 text-sm font-semibold text-[#061336] transition hover:text-[#015BFA] sm:text-lg"
                          >
                            {product.name}
                          </Link>
                        </div>

                        <Button
                          onClick={() => handleRemove(product._id)}
                          variant="transparent"
                          icon={MdClose}
                          disabled={removeMutation.isPending}
                          title="Remove product"
                          className="shrink-0 rounded-full p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-50 sm:p-2"
                        />
                      </div>

                      <div className="mt-2">
                        {product.stock > 0 ? (
                          <span className="rounded-md bg-green-50 px-2 py-1 text-[10px] font-medium text-green-600 sm:text-xs">
                            In Stock
                          </span>
                        ) : (
                          <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-medium text-red-500 sm:text-xs">
                            Out of Stock
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
                      {/* Quantity */}
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                          Quantity
                        </span>

                        <div className="flex items-center rounded-md border border-gray-200">
                          <button
                            onClick={() =>
                              handleQuantityChange(item, item.quantity - 1)
                            }
                            disabled={
                              item.quantity <= 1 ||
                              updateMutation.isPending
                            }
                            className="cursor-pointer p-1.5 text-gray-600 transition hover:text-[#015BFA] disabled:cursor-not-allowed disabled:opacity-30 sm:p-2"
                          >
                            <MdRemove size={16} />
                          </button>

                          <span className="min-w-7 text-center text-xs font-semibold text-[#061336] sm:min-w-9 sm:text-sm">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleQuantityChange(item, item.quantity + 1)
                            }
                            disabled={
                              item.quantity >= product.stock ||
                              updateMutation.isPending
                            }
                            className="cursor-pointer p-1.5 text-gray-600 transition hover:text-[#015BFA] disabled:cursor-not-allowed disabled:opacity-30 sm:p-2"
                          >
                            <MdAdd size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#061336] sm:text-lg">
                          {formatCurrency(price * item.quantity)}
                        </p>

                        {hasDiscount && (
                          <p className="text-[10px] text-gray-400 line-through sm:text-xs">
                            {formatCurrency(product.price * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Continue Shopping */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-[#015BFA] transition hover:text-[#061336]"
          >
            <MdArrowBack size={19} />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="sticky top-24 rounded-md border border-gray-100 bg-white p-3 shadow-sm md:p-5"
        >
          <h2 className="text-xl font-bold text-[#061336]">
            Order Summary
          </h2>

          <div className="mt-6 space-y-4 border-b border-gray-100 pb-5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Subtotal ({totalItems} items)
              </span>
              <span className="font-semibold text-[#061336]">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Delivery Charges
              </span>
              <span className="font-semibold text-green-600">
                FREE
              </span>
            </div>

            {totalSavings > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Total Savings
                </span>
                <span className="font-semibold text-green-600">
                  -{formatCurrency(totalSavings)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="font-semibold text-[#061336]">
              Total Amount
            </span>
            <span className="text-xl font-bold text-[#015BFA]">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <Button
            icon={MdShoppingBag}
            variant="transparent"
            text="Proceed to Checkout"
            onClick={() => navigate("/checkout")}
            disabled={validItems.some(item => item.product.stock < item.quantity)}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-linear-to-l from-[#015BFA] to-[#3b9bfc] px-5 py-3.5 font-semibold text-white transition hover:from-[#061336] hover:to-[#015BFA] disabled:cursor-not-allowed disabled:opacity-50"
          />

          {/* Benefits */}
          <div className="mt-5 space-y-3 border-t border-gray-100 pt-5">
            <div className="flex items-center gap-3">
              <MdLocalShipping
                size={21}
                className="shrink-0 text-[#015BFA]"
              />
              <span className="text-xs font-medium text-gray-500">
                Free delivery on your order
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MdSecurity
                size={21}
                className="shrink-0 text-[#015BFA]"
              />
              <span className="text-xs font-medium text-gray-500">
                Secure and safe checkout
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CartPage;