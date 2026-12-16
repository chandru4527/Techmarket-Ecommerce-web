import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  MapPin,
  Package,
  ShieldCheck,
  CreditCard,
  Truck,
  ShoppingBag,
  CheckCircle2,
  Loader2,
  Lock,
  Pencil,
  AlertCircle,
} from "lucide-react";

// hooks
import { useCurrentUser } from "../../hooks/useAuth";
import { useCart } from "../../hooks/user/useCart";
import { useCreateOrder, useVerifyPayment } from "../../hooks/user/useOrders";

// components
import Button from "../../components/Button";
import Image from "../../components/media/Image";
import Container from "../../components/Container";

// utils
import { formatCurrency } from "../../utils/formatters";
import toastify from "../../utils/toastify";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Buy Now data
  const buyNow = location.state?.buyNow === true;
  const selectedProduct = location.state?.product;
  const selectedQuantity = Math.max(
    1,
    Number(location.state?.quantity) || 1
  );

  // hooks
  const { data: userData } = useCurrentUser();
  const { data: cartData, isLoading: cartLoading } = useCart();

  const createOrder = useCreateOrder();
  const verifyPayment = useVerifyPayment();

  const [isProcessing, setIsProcessing] = useState(false);

  // user data
  const user = userData?.user || userData?.data?.user || userData;
  const cart = cartData?.cart || cartData?.data?.cart || cartData;
  const cartItems = cart?.items || [];

  // checkout items
  const items = buyNow
    ? selectedProduct
      ? [{ product: selectedProduct, quantity: selectedQuantity }]
      : []
    : cartItems;

  const address = user?.address;

  // order summary
  const orderSummary = useMemo(() => {
    const subtotal = items.reduce((total, item) => {
      const product = item.product;

      if (!product) return total;

      const price =
        product.discountPrice != null &&
        product.discountPrice < product.price
          ? product.discountPrice
          : product.price;

      return total + price * item.quantity;
    }, 0);

    const shipping = 0;
    const discount = 0;

    return {
      subtotal,
      shipping,
      discount,
      total: subtotal + shipping - discount,
    };
  }, [items]);

  // payment handler
  const handlePayment = async () => {
    if (
      !address?.street ||
      !address?.city ||
      !address?.state ||
      !address?.pincode
    ) {
      toastify.error("Please update your delivery address");
      return;
    }

    if (!items.length) {
      toastify.error(
        buyNow ? "Product information is missing" : "Your cart is empty"
      );
      return;
    }

    if (items.some((item) => !item.product?._id || item.quantity < 1)) {
      toastify.error("Invalid product information");
      return;
    }

    if (items.some((item) => item.product.stock < item.quantity)) {
      toastify.error("One or more products have insufficient stock");
      return;
    }

    setIsProcessing(true);

    try {
      const loaded = await loadRazorpay();

      if (!loaded) {
        toastify.error("Unable to load Razorpay. Please try again.");
        setIsProcessing(false);
        return;
      }

      // Create Razorpay order
      const response = await createOrder.mutateAsync({
        orderType: buyNow ? "buyNow" : "cart",
        items: items.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
        })),
      });

      const razorpay = response?.razorpay;

      if (!razorpay?.orderId || !razorpay?.key) {
        throw new Error("Unable to create payment order");
      }

      const options = {
        key: razorpay.key,
        amount: razorpay.amount,
        currency: razorpay.currency,
        name: "TechMarket",
        description: buyNow
          ? `Purchase ${selectedProduct.name}`
          : "Purchase from TechMarket",
        order_id: razorpay.orderId,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.mobile || "",
        },
        theme: {
          color: "#015BFA",
        },
        handler: async (paymentResponse) => {
          try {
            const verificationResponse = await verifyPayment.mutateAsync({
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
            });

            toastify.success("Payment successful! Your order is confirmed.");

            navigate("/order-success", {
              replace: true,
              state: {
                order: verificationResponse?.order,
              },
            });
          } catch (error) {
            toastify.error(
              error?.response?.data?.message ||
                "Payment verification failed. Please contact support."
            );
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            toastify.info("Payment cancelled");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.on("payment.failed", (response) => {
        setIsProcessing(false);
        toastify.error(
          response.error?.description || "Payment failed. Please try again."
        );
      });

      paymentObject.open();
    } catch (error) {
      toastify.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to initiate payment"
      );
      setIsProcessing(false);
    }
  };

  // loading
  if (!buyNow && cartLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-[#015BFA]" />
      </div>
    );
  }

  // empty checkout
  if (!items.length) {
    return (
      <Container>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <ShoppingBag size={35} className="text-[#015BFA]" />
          </div>

          <h2 className="text-2xl font-bold text-[#061336]">
            {buyNow ? "Product not found" : "Your cart is empty"}
          </h2>

          <p className="mt-2 text-gray-500">
            {buyNow
              ? "Please select a product before proceeding to checkout."
              : "Add some products before proceeding to checkout."}
          </p>

          <Link
            to="/shop"
            className="mt-6 rounded-xl bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-7 py-3 font-semibold text-white transition hover:shadow-lg"
          >
            Continue Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="mb-8 mt-3">
        <Link
          to={
            buyNow
              ? `/products/${selectedProduct?.slug || ""}`
              : "/cart"
          }
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#015BFA]"
        >
          <ArrowLeft size={17} />
          {buyNow ? "Back to Product" : "Back to Cart"}
        </Link>

        <h1 className="text-2xl font-bold text-[#061336] sm:text-3xl">
          Checkout
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Complete your delivery details and place your order.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {/* Delivery Address */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-md border border-gray-100 bg-white p-3 shadow-sm md:p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                  <MapPin size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-[#061336]">
                    Delivery Address
                  </h2>
                  <p className="text-xs text-gray-400">
                    Your saved delivery information
                  </p>
                </div>
              </div>

              <Link
                to="/account/profile"
                className="flex items-center gap-1.5 text-sm font-semibold text-[#015BFA] hover:text-blue-700"
              >
                <Pencil size={14} />
                Edit
              </Link>
            </div>

            {address?.street ? (
              <div className="rounded-md border border-blue-100 bg-blue-50/40 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-500" />
                  <span className="text-sm font-semibold text-[#061336]">
                    Saved Address
                  </span>
                </div>

                <h3 className="font-semibold text-[#061336]">
                  {user?.name}
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {address.street}, {address.city}, {address.state},{" "}
                  {address.pincode}, {address.country || "India"}
                </p>

                <p className="mt-2 text-sm text-gray-600">
                  Mobile: {user?.mobile || "Not available"}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2 text-red-600">
                  <AlertCircle size={18} />
                  <span className="text-sm font-semibold">
                    Delivery address is missing
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  Please add your delivery address before continuing.
                </p>

                <Link
                  to="/account/profile"
                  className="mt-3 inline-block text-sm font-semibold text-[#015BFA]"
                >
                  Add Address →
                </Link>
              </div>
            )}
          </motion.section>

          {/* Order Items */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-md border border-gray-100 bg-white p-3 shadow-sm md:p-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                <Package size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[#061336]">
                  Order Items
                </h2>
                <p className="text-xs text-gray-400">
                  {items.length} different {items.length === 1 ? "product" : "products"}
                </p>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {items.map((item, index) => {
                const product = item.product;

                if (!product) return null;

                const price =
                  product.discountPrice != null &&
                  product.discountPrice < product.price
                    ? product.discountPrice
                    : product.price;

                return (
                  <div
                    key={product._id || index}
                    className="flex gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                      <Image
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <h3 className="line-clamp-2 text-sm font-semibold text-[#061336] sm:text-base">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-xs text-gray-400">
                          {product.brand}
                        </p>

                        <div className="mt-2 flex items-end justify-between gap-2">
                          <span className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </span>

                          <span className="font-bold text-[#061336]">
                            {formatCurrency(price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* Payment Information */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-md border border-gray-100 bg-white p-3 shadow-sm md:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                <CreditCard size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[#061336]">
                  Payment Method
                </h2>
                <p className="text-xs text-gray-400">
                  Secure online payment
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-md border border-[#015BFA]/30 bg-blue-50/40 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#015BFA] shadow-sm">
                <ShieldCheck size={22} />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-semibold text-[#061336]">
                  Razorpay Secure Payment
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  UPI, Credit Card, Debit Card and Net Banking
                </p>
              </div>

              <CheckCircle2 size={19} className="text-green-600" />
            </div>
          </motion.section>
        </div>

        {/* Order Summary */}
        <motion.aside
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          className="sticky top-6 rounded-md border border-gray-100 bg-white p-3 shadow-sm md:p-5"
        >
          <h2 className="text-lg font-bold text-[#061336]">
            Order Summary
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Review your purchase
          </p>

          <div className="mt-6 space-y-4 border-b border-gray-100 pb-5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Subtotal ({items.length} items)
              </span>

              <span className="font-semibold text-[#061336]">
                {formatCurrency(orderSummary.subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Shipping
              </span>

              <span className="font-semibold text-green-600">
                {orderSummary.shipping === 0
                  ? "FREE"
                  : formatCurrency(orderSummary.shipping)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                Discount
              </span>

              <span className="font-semibold text-green-600">
                -{formatCurrency(orderSummary.discount)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="font-bold text-[#061336]">
              Total Amount
            </span>

            <span className="text-2xl font-bold text-[#015BFA]">
              {formatCurrency(orderSummary.total)}
            </span>
          </div>

          <Button
            type="button"
            variant="transparent"
            onClick={handlePayment}
            icon={Lock}
            text="Place Order"
            loading={
              isProcessing ||
              createOrder.isPending ||
              verifyPayment.isPending
            }
            disabled={
              isProcessing ||
              createOrder.isPending ||
              verifyPayment.isPending ||
              !address?.street ||
              !items.length
            }
            className="flex w-full items-center justify-center gap-2 rounded-md bg-linear-to-l from-[#015BFA] to-[#3b9bfc] px-5 py-3.5 font-semibold text-white transition hover:from-[#061336] hover:to-[#015BFA] disabled:cursor-not-allowed disabled:opacity-50"
          />

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={15} className="text-green-500" />
            Secure and encrypted payment
          </div>

          <div className="mt-5 space-y-3 rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Truck size={16} className="text-[#015BFA]" />
              Free shipping on your order
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck size={16} className="text-[#015BFA]" />
              Secure payment protection
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Package size={16} className="text-[#015BFA]" />
              Quality products from TechMarket
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
};

export default CheckoutPage;