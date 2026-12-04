import React from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";

// icons
import { MdCategory } from "react-icons/md";

// components
import Switch from "../../components/forms/Switch";
import Button from "../../components/Button";
import PageHeader from "../../components/PageHeader";
import TableToolbar from "../../components/table/TableToolbar";
import TableActionButtons from "../../components/table/TableActionButtons";
import Table from "../../components/table/Table";
import EmptyState from "../../components/EmptyState";

// modal screens
import CategoryForm from "../../modals/admin/CategoryForm";
import Confirmation from "../../modals/Confirmation";

// hooks
import { useAllCategories, useUpdateCategory, useDeleteCategory } from "../../hooks/admin/useCategories";

// utils
import toastify from "../../utils/toastify";
import { formatDate } from "../../utils/formatters";

// store
import useModalStore from "../../store/useModalStore";

const Categories = () => {
    const { openModal, closeModal, setActionLoading } = useModalStore();

    const [searchParams, setSearchParams] = useSearchParams();

    // URL parameters
    const searchValues = {
        name: searchParams.get("search") || "",
    };

    const filterValues = {
        status: searchParams.get("status") || "",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const pageSize = Math.max(1, Number(searchParams.get("limit")) || 10);

    // Debounced search
    const [debouncedSearch] = useDebounce(searchValues.name, 500);

    // API parameters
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

    // Fetch categories
    const { data, isLoading, isError, error, refetch, isFetching, } = useAllCategories(params);

    const categories = data?.result?.categories || [];
    const total = data?.result?.total || 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    // Mutations
    const { mutate: updateCategory } = useUpdateCategory();
    const { mutate: deleteCategory } = useDeleteCategory();

    // Update URL parameters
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

    // Filters
    const handleFilterChange = (key, value) => {
        updateParams({
            status: value,
            page: 1,
        });
    };

    // Reset
    const handleReset = () => {
        setSearchParams({});
    };

    // Pagination
    const handlePageChange = (nextPage) => {
        updateParams({ page: nextPage });
    };

    // Page size
    const handlePageSizeChange = (size) => {
        updateParams({
            limit: size,
            page: 1,
        });
    };

    // Reset button
    const isResetDisabled =
        !searchValues.name &&
        !filterValues.status &&
        !searchParams.has("page") &&
        !searchParams.has("limit");

    // Add category
    const handleAdd = () => {
        const formId = "category-form";

        openModal({
            title: "Add Category",
            icon: MdCategory,
            size: "lg",
            formId,
            content: (
                <CategoryForm
                    key="add-category"
                    mode="add"
                    formId={formId}
                />
            ),
            action: {
                label: "Add Category",
                variant: "theme",
                loadingText: "Adding...",
            },
        });
    };

    // Edit category
    const handleEdit = (category) => {
        const formId = "category-form";

        openModal({
            title: "Edit Category",
            icon: MdCategory,
            size: "lg",
            formId,
            content: (
                <CategoryForm
                    key={category._id}
                    category={category}
                    mode="edit"
                    formId={formId}
                />
            ),
            action: {
                label: "Update",
                variant: "themeDark",
                loadingText: "Updating...",
            },
        });
    };

    // Delete category
    const handleDelete = (category) => {
        openModal({
            icon: MdCategory,
            title: "Delete Category",
            content: (
                <Confirmation
                    key={category._id}
                    message="Are you sure you want to delete this category?"
                    data={category?.name}
                />
            ),
            action: {
                label: "Delete",
                variant: "danger",
                loadingText: "Deleting...",
                onClick: () => {
                    setActionLoading(true);

                    deleteCategory(category._id, {
                        onSuccess: (response) => {
                            toastify.success(
                                response?.message || "Category deleted successfully!"
                            );

                            closeModal();

                            // Move to previous page if the last item was deleted
                            if (categories.length === 1 && page > 1) {
                                updateParams({ page: page - 1 });
                            }
                        },
                        onError: (error) => {
                            toastify.error(
                                error?.response?.data?.message ||
                                error?.message ||
                                "Failed to delete category"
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

    // Toggle category status
    const handleStatus = (category, value) => {
        updateCategory(
            {
                id: category._id,
                data: { isActive: value },
            },
            {
                onSuccess: (response) => {
                    toastify.success(
                        response?.message || "Category status updated successfully!"
                    );
                },
                onError: (error) => {
                    toastify.error(
                        error?.response?.data?.message ||
                        error?.message ||
                        "Failed to update category status"
                    );
                },
            }
        );
    };

    // Table columns
    const columns = [
        {
            key: "name",
            header: "Name",
            minWidth: "180px",
            render: (row) => (
                <p className="font-semibold text-slate-800">
                    {row?.name}
                </p>
            ),
        },
        {
            key: "slug",
            header: "Slug",
            minWidth: "180px",
            render: (row) => (
                <p className="font-semibold text-slate-600">
                    {row?.slug}
                </p>
            ),
        },
        {
            key: "description",
            header: "Description",
            minWidth: "250px",
            render: (row) => (
                <p
                    className="max-w-80 truncate text-sm text-slate-500"
                    title={row?.description}
                >
                    {row?.description || "-"}
                </p>
            ),
        },
        {
            key: "order",
            header: "Order",
            render: (row) => (
                <span className="font-medium text-slate-700">
                    {row?.order}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            accessor: "isActive",
            render: (row) => (
                <Switch
                    checked={row?.isActive}
                    label={row?.isActive ? "Active" : "Inactive"}
                    onCheckedChange={(value) => handleStatus(row, value)}
                    activeColor="bg-green-600"
                    size="sm"
                    ariaLabel={`Toggle ${row?.name} status`}
                />
            ),
        },
        {
            key: "createdAt",
            header: "Created Date",
            minWidth: "120px",
            render: (row) => (
                <span className="text-sm">
                    {formatDate(row?.createdAt)}
                </span>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            render: (row) => (
                <TableActionButtons
                    row={row}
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
                icon={MdCategory}
                title="Failed to Load Categories"
                variant="minimal"
                description={error?.message || "Something went wrong while fetching categories. Please try again."}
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
                titleIcon={MdCategory}
                title="Categories"
                description="Manage and organize your product categories."

                actionLabel="Add Category"
                actionVariant="theme"
                onClick={handleAdd}

                onRefresh={refetch}
                refreshLoading={isFetching}
            />

            <TableToolbar
                searchFields={[
                    {
                        key: "name",
                        type: "search",
                        label: "Name",
                        placeholder: "Search by category name...",
                    },
                ]}
                searchValues={searchValues}
                onSearchChange={handleSearchChange}
                filters={[
                    {
                        key: "status",
                        label: "Status",
                        placeholder: "All Statuses",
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
                data={categories}
                loading={isLoading || isFetching}
                rowKey="_id"
                page={page}
                total={total}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                emptyMessage={
                    <EmptyState
                        icon={MdCategory}
                        iconSize={26}
                        variant="minimal"
                        size="sm"
                        title="No Categories Found"
                        description="No categories match your search or filter criteria. Try adjusting your filters."
                    />
                }
            />

        </div>
    );
};

export default Categories;