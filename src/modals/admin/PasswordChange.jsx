import React from "react";

// icons
import { MdLock } from "react-icons/md";

// form
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// components
import Input from "../../components/forms/Input";

// hook
import { useUpdatePassword } from "../../hooks/admin/useAdminProfile";

// store
import useModalStore from "../../store/useModalStore";

// utils
import toastify from "../../utils/toastify";

const passwordSchema = z.object({
    currentPassword: z.string()
        .min(1, "Current password is required"),

    newPassword: z.string()
        .min(6, "Password must be at least 6 characters")
        .max(64, "Password cannot exceed 64 characters"),

    confirmPassword: z.string()
        .min(1, "Please confirm your new password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
}).refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must differ from your current password",
    path: ["newPassword"],
});

const PasswordChange = ({ formId }) => {
    const { closeModal, setActionLoading } = useModalStore();

    const { mutateAsync: updatePassword } = useUpdatePassword();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data) => {
        setActionLoading(true);

        try {
            await updatePassword({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
                confirmPassword: data.confirmPassword
            });

            toastify.success("Password updated successfully!");
            reset();
            closeModal();

        } catch (error) {
            toastify.error(
                error?.response?.data?.message || "Failed to update password."
            );
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            id={formId}
            className="space-y-5"
        >
            <Input
                label="Current Password"
                type="password"
                placeholder="Enter current password"
                icon={MdLock}
                error={errors.currentPassword?.message}
                {...register("currentPassword")}
            />

            <Input
                label="New Password"
                type="password"
                placeholder="Enter new password"
                icon={MdLock}
                error={errors.newPassword?.message}
                {...register("newPassword")}
            />

            <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
                icon={MdLock}
                error={errors.confirmPassword?.message}
                {...register("confirmPassword")}
            />
        </form>
    );
};

export default PasswordChange;