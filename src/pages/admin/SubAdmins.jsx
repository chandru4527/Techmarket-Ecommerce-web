import React from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";

// Icons
import { MdAdd, MdAdminPanelSettings } from "react-icons/md";

// Components
import PageHeader from "../../components/PageHeader";
import Switch from "../../components/forms/Switch";
import TableToolbar from "../../components/table/TableToolbar";
import Table from "../../components/table/Table";
import TableActionsButtons from "../../components/table/TableActionButtons";
import EmptyState from "../../components/EmptyState";
import Badge from "../../components/Badge";
import Button from "../../components/Button";

// Modal screens
import SubAdminView from "../../modals/admin/SubAdminView";
import SubAdminForm from "../../modals/admin/SubAdminForm";
import Confirmation from "../../modals/Confirmation";

// Hooks
import { useAllSubAdmins, useEditSubAdmin, useDeleteSubAdmin, } from "../../hooks/admin/useSubAdmins";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import toastify from "../../utils/toastify";
import { formatDate } from "../../utils/formatters";

const SubAdmins = () => {

    const { openModal, closeModal, setActionLoading } = useModalStore();
    const [searchParams, setSearchParams] = useSearchParams();

    // URL parameters
    const searchValues = {
        name: searchParams.get("search") || "",
        email: searchParams.get("email") || "",
    };

    const filterValues = {
        status: searchParams.get("status") || "",
    };

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const pageSize = Math.max(1, Number(searchParams.get("limit")) || 10);

    // Debounced search
    const [debouncedName] = useDebounce(searchValues.name, 500);
    const [debouncedEmail] = useDebounce(searchValues.email, 500);

    // API parameters
    const params = {
        ...(debouncedName.trim() && { name: debouncedName.trim() }),
        ...(debouncedEmail.trim() && { email: debouncedEmail.trim() }),
        ...(filterValues.status && { status: filterValues.status }),
        page,
        limit: pageSize,
    };

    // Fetch sub-admins
    const { data, isLoading, isError, refetch, isFetching,error } = useAllSubAdmins(params);

    const subAdmins = data?.result?.subAdmins || [];
    const totalSubAdmins = data?.result?.totalSubAdmins || 0;
    const totalPages = Math.max(1, Math.ceil(totalSubAdmins / pageSize));

    // Mutations
    const { mutate: editSubAdmin } = useEditSubAdmin();
    const { mutate: deleteSubAdmin } = useDeleteSubAdmin();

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
            [key === "name" ? "search" : "email"]: value.trimStart(),
            page: 1,
        });
    };

    // Filter
    const handleFilterChange = (key, value) => {
        updateParams({ status: value, page: 1 });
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
        updateParams({ limit: size, page: 1 });
    };

    const isResetDisabled =
        !searchValues.name &&
        !searchValues.email &&
        !filterValues.status &&
        !searchParams.has("page") &&
        !searchParams.has("limit");

    // Add sub-admin
    const handleAdd = () => {
        const formId = "sub-admin-form";

        openModal({
            icon: MdAdminPanelSettings,
            title: "Add Sub-admin",
            content: <SubAdminForm key="add-subAdmin" mode="add" formId={formId} />,
            size: "lg",
            formId,
            action: {
                label: "Create Sub-admin",
                variant: "themeDark",
                loadingText: "Creating...",
            },
        });
    };

    // View sub-admin
    const handleView = (subAdmin) => {
        openModal({
            icon: MdAdminPanelSettings,
            title: "Sub-admin Details",
            size: "lg",
            content: <SubAdminView key={subAdmin._id} subAdmin={subAdmin} />,
            action: {
                variant: "theme",
            },
        });
    };

    // Edit sub-admin
    const handleEdit = (subAdmin) => {
        const formId = "sub-admin-form";

        openModal({
            icon: MdAdminPanelSettings,
            title: "Edit Sub-admin",
            content: (
                <SubAdminForm
                    key={subAdmin._id}
                    mode="edit"
                    data={subAdmin}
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

    // Delete sub-admin
    const handleDelete = (subAdmin) => {
        openModal({
            icon: MdAdminPanelSettings,
            title: "Delete Sub-admin",
            content: (
                <Confirmation
                    key={subAdmin._id}
                    message="Are you sure you want to delete this sub-admin?"
                    data={subAdmin.name}
                />
            ),
            action: {
                label: "Delete",
                variant: "danger",
                loadingText: "Deleting...",
                onClick: () => {
                    setActionLoading(true);

                    deleteSubAdmin(subAdmin._id, {
                        onSuccess: (response) => {
                            toastify.success(
                                response?.message || "Sub-admin deleted successfully"
                            );
                            closeModal();
                        },
                        onError: (error) => {
                            toastify.error(
                                error?.response?.data?.message ||
                                error?.message ||
                                "Failed to delete sub-admin"
                            );
                        },
                        onSettled: () => setActionLoading(false),
                    });
                },
            },
        });
    };

    // status change
    const handleStatus = (subAdmin, isActive) => {
        editSubAdmin(
            { id: subAdmin._id, data: { isActive } },
            {
                onSuccess: () => {
                    toastify.success(
                        `Sub-admin ${value ? "activated" : "deactivated"} successfully`
                    );
                },
                onError: (error) => {
                    toastify.error(
                        error?.response?.data?.message ||
                        error?.message ||
                        "Failed to update sub-admin status"
                    );
                },
            }
        );
    };

    // columns
    const columns = [
        {
            key: "name",
            label: "Name",
            minWidth: "150px",
            render: (row) => (
                <p className="font-semibold text-slate-800">
                    {row.name}
                </p>
            ),
        },
        {
            key: "email",
            label: "Email",
            minWidth: "160px",
            render: (row) => (
                <p className="font-semibold text-slate-800">
                    {row.email}
                </p>
            ),
        },
        {
            key: "mobile",
            label: "Mobile",
            minWidth: "130px",
            render: (row) => (
                <span className="text-sm text-slate-600">
                    {row.mobile || "-"}
                </span>
            ),
        },
        {
            key: "permissions",
            label: "Permissions",
            minWidth: "200px",
            render: (row) => {
                const permissions = row.permissions || [];
                const visiblePermissions = permissions.slice(0, 2);
                const remainingCount = permissions.length - 2;

                return (
                    <div className="flex max-w-64 flex-wrap items-center gap-1.5">
                        {permissions.length > 0 ? (
                            <>
                                {visiblePermissions.map((permission) => (
                                    <Badge
                                        key={permission}
                                        text={permission}
                                        variant="info"
                                    />
                                ))}
                                {remainingCount > 0 && (
                                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                                        +{remainingCount}
                                    </span>
                                )}
                            </>
                        ) : (
                            <span className="text-sm text-slate-400">
                                No permissions
                            </span>
                        )}
                    </div>
                );
            },
        },
        {
            key: "isActive",
            label: "Status",
            render: (row) => (
                <Switch
                    checked={row.isActive}
                    label={row.isActive ? "Active" : "Inactive"}
                    labelPosition="left"
                    onCheckedChange={(value) => handleStatus(row, value)}
                    activeColor="bg-green-600"
                    size="sm"
                    ariaLabel={`Toggle ${row.name} status`}
                />
            ),
        },
        {
            key: "createdAt",
            label: "Date Created",
            minWidth: "130px",
            render: (row) => (
                <span className="text-sm text-slate-600">
                    {formatDate(row.createdAt)}
                </span>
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
                icon={MdAdminPanelSettings}
                title="Failed to Load Sub-admins"
                variant="minimal"
                description={ error?.message || "Something went wrong while fetching sub-admin records. Please try again."}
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
                titleIcon={MdAdminPanelSettings}
                title="Sub-admins"
                description="Manage sub-admin accounts, permissions, and access status."

                actionLabel="Add Sub-admin"
                actionIcon={MdAdd}
                actionVariant="theme"
                onClick={handleAdd}

                onRefresh={refetch}
                refreshLoading={isLoading || isFetching}
            />

            <TableToolbar
                searchFields={[
                    {
                        key: "name",
                        type: "search",
                        label: "Name",
                        placeholder: "Search by name...",
                    },
                    {
                        key: "email",
                        type: "search",
                        label: "Email",
                        placeholder: "Search by email...",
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
                data={subAdmins}
                loading={isLoading}
                page={page}
                pageSize={pageSize}
                totalItems={totalSubAdmins}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                emptyMessage={
                    <EmptyState
                        icon={MdAdminPanelSettings}
                        size="sm"
                        title="No Sub-admins Found"
                        description="No sub-admins match your search or filter criteria."
                        variant="minimal"
                    />
                }
            />

        </div>
    );
};

export default SubAdmins;