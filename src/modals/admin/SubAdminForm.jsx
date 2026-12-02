import React from "react";
import { useForm, Controller } from "react-hook-form";

// Icons
import { MdAdminPanelSettings } from "react-icons/md";

// Components
import Input from "../../components/forms/Input";
import Checkbox from "../../components/forms/Checkbox";

// Hooks
import { useCreateSubAdmin, useEditSubAdmin } from "../../hooks/admin/useSubAdmins";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import toastify from "../../utils/toastify";

const PERMISSIONS = [
    { label: "Dashboard", value: "dashboard" },
    { label: "Users", value: "users" },
    { label: "Sub-admins", value: "sub-admins" },
    { label: "Categories", value: "categories" },
    { label: "Products", value: "products" },
    { label: "Orders", value: "orders" },
    { label: "Banners", value: "banners" },
    { label: "Coupons", value: "coupons" },
    { label: "Reviews", value: "reviews" },
];

const SubAdminForm = ({ mode = "add", data = null, formId }) => {
    const isEdit = mode === "edit";

    const { closeModal, setActionLoading } = useModalStore();
    const { mutate: createSubAdmin } = useCreateSubAdmin();
    const { mutate: editSubAdmin } = useEditSubAdmin();

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: data?.name || "",
            email: data?.email || "",
            password: "",
            mobile: data?.mobile || "",
            permissions: data?.permissions || [],
        },
    });

    const onSubmit = (values) => {
        setActionLoading(true);

        const { password, ...rest } = values;

        const payload = {
            ...rest,
            ...(password ? { password } : {}),
        };

        const callbacks = {
            onSuccess: (response) => {
                toastify.success(
                    response?.message ||
                    `Sub-admin ${isEdit ? "updated" : "created"} successfully`
                );
                closeModal();
            },
            onError: (error) => {
                toastify.error(
                    error?.response?.data?.message ||
                    error?.message ||
                    `Failed to ${isEdit ? "update" : "create"} sub-admin`
                );
            },
            onSettled: () => setActionLoading(false),
        };

        if (isEdit) {
            editSubAdmin({ id: data._id, data: payload }, callbacks);
        } else {
            createSubAdmin(payload, callbacks);
        }
    };

    return (
        <form
            id={formId}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="Full Name"
                    placeholder="Enter full name"
                    {...register("name", {
                        required: "Name is required",
                        minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters",
                        },
                    })}
                    error={errors.name?.message}
                />

                <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter email address"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                        },
                    })}
                    error={errors.email?.message}
                />

                <Input
                    label="Mobile Number"
                    placeholder="Enter mobile number"
                    {...register("mobile", {
                        pattern: {
                            value: /^[0-9]{10}$/,
                            message: "Enter a valid 10-digit mobile number",
                        },
                    })}
                    error={errors.mobile?.message}
                />

                <Input
                    label={isEdit ? "New Password" : "Password"}
                    type="password"
                    placeholder={isEdit ? "Enter new password" : "Enter password"}
                    helperText={isEdit ? "Optional. Leave empty to keep the current password." : ""}
                    {...register("password", {
                        ...(isEdit ? {} : {
                            required: "Password is required",
                        }),
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                        },
                    })}
                    error={errors.password?.message}
                />
            </div>

            {/* Permissions */}
            <div className="space-y-3">
                <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                        Assign Permissions
                    </h3>
                    <p className="text-xs text-slate-500">
                        Select the modules this sub-admin can access.
                    </p>
                </div>

                <Controller
                    name="permissions"
                    control={control}
                    render={({ field }) => (
                        <div className="grid grid-cols-1 gap-3 rounded-md border border-slate-200 p-4 sm:grid-cols-2 md:grid-cols-3">
                            {PERMISSIONS.map((permission) => (
                                <Checkbox
                                    key={permission.value}
                                    label={permission.label}
                                    checked={field.value.includes(permission.value)}
                                    onChange={(event) => {
                                        const updated = event.target.checked
                                            ? [...field.value, permission.value]
                                            : field.value.filter(
                                                (item) => item !== permission.value
                                            );

                                        field.onChange(updated);
                                    }}
                                />
                            ))}
                        </div>
                    )}
                />
            </div>

            <div className="flex items-center justify-between rounded-md bg-blue-50 p-3">
                <div className="flex items-center gap-2 text-sm text-blue-700">
                    <MdAdminPanelSettings size={20} />
                    <span>
                        {isEdit
                            ? "Update sub-admin information and permissions."
                            : "A new sub-admin account will be created."}
                    </span>
                </div>
            </div>
        </form>
    );
};

export default SubAdminForm;