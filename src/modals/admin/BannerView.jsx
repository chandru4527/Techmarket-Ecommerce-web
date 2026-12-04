import React from "react";

// icons
import {
    MdCheckCircle, MdCancel, MdViewCarousel, MdCalendarMonth, MdFormatListNumbered, MdLink, MdChat,
} from "react-icons/md";

// components
import Badge from "../../components/Badge";
import Image from "../../components/media/Image";
import EmptyState from "../../components/EmptyState";

// utils
import { formatDate } from "../../utils/formatters";

const BannerView = ({ banner }) => {

    if (!banner) {
        return (
            <EmptyState
                icon={MdViewCarousel}
                size="md"
                variant="minimal"
                title="Banner Not Found"
                description="No banner information is available to display."
            />
        );
    }

    const isActive = banner?.isActive;

    return (
        <div className="space-y-5">

            {/* Banner Preview */}
            <div className="group relative h-40 w-full overflow-hidden rounded-md border border-gray-200 bg-gray-100 sm:h-48 md:h-56">
                <Image
                    src={banner?.image}
                    alt={banner?.title || "Banner"}
                    className="h-full w-full object-cover rounded-md"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                <div className="absolute right-3 top-3">
                    <Badge
                        text={isActive ? "Active" : "Inactive"}
                        variant={isActive ? "success" : "danger"}
                    />
                </div>

                <div className="absolute bottom-3 left-4 right-4">
                    <p className="line-clamp-2 text-lg font-bold text-white drop-shadow-md md:text-xl font-sans">
                        {banner?.title || "Untitled Banner"}
                    </p>
                </div>
            </div>

            {/* Banner Information */}
            <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                    <MdViewCarousel size={24} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="wrap-break-word text-lg font-bold text-gray-900">
                        {banner?.title || "Untitled Banner"}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                        Homepage Banner
                    </p>
                </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-md border border-gray-200 bg-white p-3">
                    <div className="flex items-center gap-2 text-gray-500">
                        <MdFormatListNumbered className="text-lg text-violet-600" />
                        <span className="text-xs font-medium">Display Order</span>
                    </div>
                    <p className="mt-2 text-lg font-bold text-gray-800">
                        {banner?.order ?? 0}
                    </p>
                </div>

                <div className="rounded-md border border-gray-200 bg-white p-3">
                    <div className="flex items-center gap-2 text-gray-500">
                        <MdCalendarMonth className="text-lg text-[#015BFA]" />
                        <span className="text-xs font-medium">Created Date</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-gray-800">
                        {formatDate(banner?.createdAt)}
                    </p>
                </div>
            </div>

            {/* Description */}
            <div className="rounded-md border border-gray-200 bg-white p-4">
                <div className="mb-3 flex items-center gap-2">
                    <MdChat className="text-xl text-[#015BFA]" />
                    <h4 className="text-sm font-semibold text-gray-800">
                        Description
                    </h4>
                </div>

                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-6 text-gray-600">
                    {banner?.description || "No description available."}
                </p>
            </div>

            {/* Redirect Link */}
            <div className="rounded-md border border-gray-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2">
                    <MdLink className="text-xl text-purple-600" />
                    <h4 className="text-sm font-semibold text-gray-800">
                        Redirect Link
                    </h4>
                </div>

                <p className="wrap-break-word text-sm font-medium text-[#015BFA]">
                    {banner?.link || "/shop"}
                </p>
            </div>

            {/* Status */}
            <div className={`flex items-start gap-3 rounded-md border p-4 ${isActive
                ? "border-green-200 bg-green-50"
                : "border-gray-200 bg-gray-50"
                }`}>
                {isActive ? (
                    <MdCheckCircle className="mt-0.5 shrink-0 text-xl text-green-600" />
                ) : (
                    <MdCancel className="mt-0.5 shrink-0 text-xl text-gray-500" />
                )}

                <div>
                    <p className={`text-sm font-semibold ${isActive ? "text-green-800" : "text-gray-700"
                        }`}>
                        {isActive ? "Banner is active" : "Banner is inactive"}
                    </p>

                    <p className={`mt-1 text-xs leading-5 ${isActive ? "text-green-700" : "text-gray-500"
                        }`}>
                        {isActive
                            ? "This banner is enabled on the platform."
                            : "This banner is currently disabled on the platform."}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BannerView;