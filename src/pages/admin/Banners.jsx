import React from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";

// Icons
import { MdAdd, MdViewCarousel, MdRefresh, MdErrorOutline, MdImage, } from "react-icons/md";

// Components
import Image from "../../components/media/Image";
import PageHeader from "../../components/PageHeader";
import Switch from "../../components/forms/Switch";
import TableToolbar from "../../components/table/TableToolbar";
import Table from "../../components/table/Table";
import TableActionsButtons from "../../components/table/TableActionButtons";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";

// Modal screens
import BannerForm from "../../modals/admin/BannerForm";
import BannerView from "../../modals/admin/BannerView";
import Confirmation from "../../modals/Confirmation";

// Hooks
import { useAdminBanners, useUpdateBanner, useDeleteBanner, } from "../../hooks/admin/useAdminBanners";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import toastify from "../../utils/toastify";

const Banners = () => {
    const { openModal, closeModal, setActionLoading } = useModalStore();

    const [searchParams, setSearchParams] = useSearchParams();

    const searchValues = {
        title: searchParams.get("search") || "",
    };

    const filterValues = {
        status: searchParams.get("status") || "",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const pageSize = Math.max(1, Number(searchParams.get("limit")) || 10);

    const [debouncedSearch] = useDebounce(searchValues.title, 500);

    const params = {
        ...(debouncedSearch.trim() && {
            search: debouncedSearch.trim(),
        }),
        ...(filterValues.status && {
            status: filterValues.status,
        }),
        page,
        limit: pageSize,
    };

    const { data, isLoading, isError, error, refetch, isFetching, } = useAdminBanners(params);

    const { mutate: updateBanner } = useUpdateBanner();
    const { mutate: deleteBanner } = useDeleteBanner();

    const banners = data?.result?.banners || [];
    const totalBanners = data?.result?.totalBanners || 0;
    const totalPages = Math.max(1, Math.ceil(totalBanners / pageSize));

    // Update URL params
    const updateParams = (updates) => {
        setSearchParams((previous) => {
            const next = new URLSearchParams(previous);

            Object.entries(updates).forEach(([key, value]) => {
                if (value === "" || value === null || value === undefined) {
                    next.delete(key);
                } else {
                    next.set(key, String(value));
                }
            });

            return next;
        });
    };

    // Search
    const handleSearchChange = (key, value) => {
        updateParams({
            search: value,
            page: 1,
        });
    };

    // Filter
    const handleFilterChange = (key, value) => {
        updateParams({
            status: value,
            page: 1,
        });
    };

    // Reset
    const handleReset = () => { setSearchParams({}); };

    // Pagination
    const handlePageChange = (nextPage) => {
        updateParams({ page: nextPage });
    };

    const handlePageSizeChange = (size) => {
        updateParams({
            limit: size,
            page: 1,
        });
    };

    const isResetDisabled =
        !searchValues.title &&
        !filterValues.status &&
        !searchParams.has("page") &&
        !searchParams.has("limit");

    // Add banner
    const handleAdd = () => {
        const formId = "banner-form";

        openModal({
            icon: MdViewCarousel,
            title: "Add Banner",
            content: <BannerForm key="add-banner" mode="add" formId={formId} />,
            size: "lg",
            formId,
            action: {
                label: "Add Banner",
                loadingText: "Adding...",
            },
        });
    };

    // View banner
    const handleView = (banner) => {
        openModal({
            icon: MdViewCarousel,
            title: "Banner Details",
            content: <BannerView key={banner._id} banner={banner} />,
            size: "lg",
            action: {
                variant: "theme",
            },
        });
    };

    // Edit banner
    const handleEdit = (banner) => {
        const formId = "banner-form";

        openModal({
            icon: MdViewCarousel,
            title: "Edit Banner",
            content: (
                <BannerForm
                    key={banner._id}
                    mode="edit"
                    banner={banner}
                    formId={formId}
                />
            ),
            size: "lg",
            formId,
            action: {
                label: "Update",
                variant: "success",
                loadingText: "Updating...",
            },
        });
    };

    // Delete banner
    const handleDelete = (banner) => {
        openModal({
            icon: MdViewCarousel,
            title: "Delete Banner",
            content: (
                <Confirmation
                    key={banner._id}
                    message="Are you sure you want to delete this banner?"
                    data={banner.title}
                />
            ),
            action: {
                label: "Delete",
                variant: "danger",
                loadingText: "Deleting...",
                onClick: () => {
                    setActionLoading(true);

                    deleteBanner(banner._id, {
                        onSuccess: () => {
                            toastify.success("Banner deleted successfully");

                            if (banners.length === 1 && page > 1) {
                                updateParams({ page: page - 1 });
                            }

                            closeModal();
                        },
                        onError: (error) => {
                            toastify.error(
                                error?.message || "Failed to delete banner"
                            );
                        },
                        onSettled: () => {
                            setActionLoading(false);
                        },
                    });
                },
            },
        });
    };

    // Update banner status
    const handleBannerStatus = (banner, value) => {
        updateBanner(
            {
                id: banner._id,
                data: { isActive: value },
            },
            {
                onSuccess: () => {
                    toastify.success(
                        `Banner ${value ? "activated" : "deactivated"} successfully`
                    );
                },
                onError: (error) => {
                    toastify.error(
                        error?.message || "Failed to update banner status"
                    );
                },
            }
        );
    };

    // Table columns
    const columns = [
        {
            key: "image",
            label: "Banner",
            minWidth: "110px",
            render: (row) => (
                <Image
                    src={row.image}
                    alt={row.title}
                    className="h-12 w-20 rounded-md border border-slate-200 object-cover"
                />
            ),
        },
        {
            key: "title",
            label: "Title",
            minWidth: "150px",
            render: (row) => (
                <p className="font-semibold text-slate-800">
                    {row.title}
                </p>
            ),
        },
        {
            key: "description",
            label: "Description",
            minWidth: "180px",
            render: (row) => (
                <p
                    className="block max-w-60 truncate text-sm text-slate-500"
                    title={row.description}
                >
                    {row.description || "-"}
                </p>
            ),
        },
        {
            key: "link",
            label: "Link",
            minWidth: "100px",
            render: (row) => (
                <span
                    className="block max-w-35 truncate text-sm font-medium text-blue-600"
                    title={row.link}
                >
                    {row.link || "/shop"}
                </span>
            ),
        },
        {
            key: "order",
            label: "Order",
            render: (row) => (
                <span className="inline-flex text-sm font-semibold text-gary-800">
                    {row.order}
                </span>
            ),
        },
        {
            key: "isActive",
            label: "Status",
            render: (row) => (
                <Switch
                    checked={row.isActive}
                    label={row.isActive ? "Active" : "Inactive"}
                    labelPosition="right"
                    onCheckedChange={(value) => handleBannerStatus(row, value)}
                    activeColor="bg-green-600"
                    size="sm"
                    ariaLabel={`Toggle ${row.title} status`}
                />
            ),
        },
        {
            key: "actions",
            label: "Actions",
            render: (row) => (
                <TableActionsButtons
                    row={row}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ),
        },
    ];

    // Error state
    if (isError) {
        return (
            <EmptyState
                icon={MdViewCarousel}
                title="Failed to Load Banners"
                variant="minimal"
                description={ error?.message || "Something went wrong while fetching banner records. Please try again."}
                size="md"
                action={
                    <Button
                        type="button"
                        variant="themeDark"
                        onClick={refetch}
                        disabled={isFetching}
                        text={isFetching ? "Retrying..." : "Try Again"}
                    />
                }
            />
        );
    }

    return (
        <div className="space-y-5">

            <PageHeader
                titleIcon={MdViewCarousel}
                title="Banners"
                description="Manage promotional banners displayed on your platform."

                actionLabel="New Banner"
                actionIcon={MdAdd}
                actionVariant="theme"
                onClick={handleAdd}

                onRefresh={refetch}
                refreshLoading={isFetching}
            />

            <TableToolbar
                searchFields={[
                    {
                        key: "title",
                        type: "search",
                        label: "Search Banner",
                        placeholder: "Search by banner title...",
                    },
                ]}
                searchValues={searchValues}
                onSearchChange={handleSearchChange}
                filters={[
                    {
                        key: "status",
                        label: "Status",
                        placeholder: "All Status",
                        options: [
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ],
                    },
                ]}
                filterValues={filterValues}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                isResetDisabled={isResetDisabled}
            />

            <Table
                columns={columns}
                data={banners}
                loading={isLoading}
                page={page}
                pageSize={pageSize}
                totalItems={totalBanners}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                emptyMessage={
                    <EmptyState
                        icon={MdViewCarousel}
                        size="sm"
                        title="No banners found"
                        description="No promotional banners match your search or filters."
                        variant="minimal"
                    />
                }
            />
        </div>
    );
};

export default Banners;