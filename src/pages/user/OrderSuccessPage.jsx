import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";

// icons
import { CheckCircle2, Package, ArrowRight, ShoppingBag, ClipboardCheck} from "lucide-react";

// components
import Container from "../../components/Container";

// utils
import { formatCurrency } from "../../utils/formatters";

const OrderSuccessPage = () => {

  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <Container className="shadow-now border-none">
        <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <Package size={35} className="text-[#015BFA]" />
          </div>

          <h1 className="text-2xl font-bold text-[#061336]">
            Order Information Unavailable
          </h1>

          <p className="mt-2 max-w-md text-sm text-gray-500">
            Your order details are not available on this page.
            You can check your orders from your account.
          </p>

          <Link
            to="/account/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-6 py-3 font-semibold text-white transition hover:shadow-lg"
          >
            View My Orders
            <ArrowRight size={17} />
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="shadow-now">
      <div className="flex min-h-[75vh] items-center justify-center py-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm"
        >
          <div className="bg-linear-to-br from-[#061336] via-[#0b2460] to-[#015BFA] px-5 py-10 text-center sm:px-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white"
            >
              <CheckCircle2 size={45} className="text-green-500" />
            </motion.div>

            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Order Placed Successfully!
            </h1>

            <p className="mt-3 text-sm leading-6 text-blue-100">
              Thank you for shopping with TechMarket. Your payment has been
              verified and your order is confirmed.
            </p>
          </div>

          <div className="p-5 sm:p-8">
            <div className="rounded-md border border-green-100 bg-green-50 p-4">
              <div className="flex items-center gap-3">
                <ClipboardCheck size={22} className="text-green-600" />

                <div>
                  <p className="text-xs text-gray-500">
                    Order Number
                  </p>
                  <h2 className="font-bold text-[#061336]">
                    {order.orderNumber}
                  </h2>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-500">Payment Status</span>
                <span className="font-semibold text-green-600">
                  Paid
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-500">Order Status</span>
                <span className="font-semibold text-[#015BFA]">
                  Confirmed
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-semibold text-[#061336]">
                  Razorpay
                </span>
              </div>

              <div className="flex justify-between gap-3 border-t border-gray-100 pt-4">
                <span className="font-bold text-[#061336]">
                  Total Paid
                </span>
                <span className="text-xl font-bold text-[#015BFA]">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>
            </div>

            {order.items?.length > 0 && (
              <div className="mt-7 border-t border-gray-100 pt-5">
                <h3 className="mb-4 font-bold text-[#061336]">
                  Order Items
                </h3>

                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-sm font-semibold text-[#061336]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <span className="shrink-0 text-sm font-semibold text-[#061336]">
                        {formatCurrency(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                to="/account/orders"
                className="flex items-center justify-center gap-2 rounded-md bg-linear-to-r from-[#015BFA] to-[#3b9bfc] px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg"
              >
                <Package size={17} />
                View My Orders
              </Link>

              <Link
                to="/shop"
                className="flex items-center justify-center gap-2 rounded-md border border-gray-200 px-5 py-3 text-sm font-semibold text-[#061336] transition hover:border-[#015BFA] hover:text-[#015BFA]"
              >
                <ShoppingBag size={17} />
                Continue Shopping
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </Container>
  );
};

export default OrderSuccessPage;