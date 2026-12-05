import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

// icons
import { MdLockOutline, MdShield, MdArrowLeft, MdLock } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";

// components
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import Input from "../../components/forms/Input";
import Loader from "../../components/Loader";

// hooks
import { useCurrentUser } from "../../hooks/useAuth";
import { useUpdatePassword } from "../../hooks/user/useProfile";

// utils
import toastify from "../../utils/toastify";

const ChangePassword = () => {

    const navigate = useNavigate();

    const { data: user, isLoading } = useCurrentUser();
    const { mutate, isPending } = useUpdatePassword();

    const { register, handleSubmit, reset, watch, formState: { errors }, } = useForm({
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const newPassword = watch("newPassword");

    const onSubmit = (data) => {
        mutate(data, {
            onSuccess: (res) => {
                reset();
                navigate("/account");
                toastify.success(res?.message || "Password updated successfully!");
            },
            onError: (error) => {
                toastify.error(
                    error?.response?.data?.message || "Failed to update password!"
                );
            },
        });
    };

    if (isLoading) {
        return <Loader variant="bars" fullscreen />;
    }

    if (!user) {
        return (
            <EmptyState
                title="Login Required"
                description="Please log in to your account to change your password."
                icon={MdLockOutline}
                variant="primary"
                action={
                    <Button
                        text="Login Now"
                        onClick={() => navigate("/login")}
                    />
                }
            />
        );
    }

    if (user?.uid) {
        return (
            <EmptyState
                title="Google Account"
                description="You signed in using Google. Please manage your password and security settings through your Google account."
                icon={FcGoogle}
                variant="primary"
                action={
                    <Button
                        text="Back to Account"
                        onClick={() => navigate("/account")}
                    />
                }
            />
        );
    }

    return (
        <div className="space-y-5">
            {/* Header */}
            <div>
                <Link
                    to="/account"
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#015BFA]"
                >
                    <MdArrowLeft size={20} />
                    Back to account
                </Link>

                <h1 className="text-2xl font-bold text-gray-900">
                    Change Password
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Update your password to keep your account secure.
                </p>
            </div>

            {/* Form Card */}
            <div className="rounded-md p-3">
                <div className="mb-7 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
                        <MdLockOutline size={25} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Password Information
                        </h2>
                        <p className="text-sm text-gray-500">
                            Enter your existing and new password.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                    {/* Current Password */}
                    <Input
                        label="Current Password"
                        type="password"
                        icon={MdLock}
                        placeholder="Enter current password"
                        error={errors.currentPassword?.message}
                        {...register("currentPassword", {
                            required: "Current password is required",
                        })}
                    />

                    {/* New Password */}
                    <Input
                        label="New Password"
                        type="password"
                        icon={MdLock}
                        placeholder="Enter new password"
                        error={errors.newPassword?.message}
                        {...register("newPassword", {
                            required: "New password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 8 characters",
                            },
                            maxLength: {
                                value: 64,
                                message: "Password cannot exceed 64 characters",
                            },
                            validate: (value) =>
                                value !== watch("currentPassword") ||
                                "New password must be different from current password",
                        })}
                    />

                    {/* Confirm Password */}
                    <Input
                        label="Confirm New Password"
                        type="password"
                        icon={MdLock}
                        placeholder="Confirm new password"
                        error={errors.confirmPassword?.message}
                        {...register("confirmPassword", {
                            required: "Please confirm your new password",
                            validate: (value) =>
                                value === newPassword || "Passwords do not match",
                        })}
                    />

                    {/* Password Tips */}
                    <div className="flex gap-3 rounded-md border border-blue-100 bg-blue-50/70 p-4">
                        <MdShield
                            className="mt-0.5 shrink-0 text-[#015BFA]"
                            size={21}
                        />

                        <div>
                            <p className="text-sm font-semibold text-gray-800">
                                Password security tips
                            </p>

                            <p className="mt-1 text-xs leading-5 text-gray-600">
                                Use at least 6 characters. Combine uppercase letters,
                                lowercase letters, numbers and special characters for
                                a stronger password.
                            </p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => reset()}
                            disabled={isPending}
                            text=" Cancel"
                        />

                        <Button
                            type="submit"
                            variant="success"
                            disabled={isPending}
                            loading={isPending}
                            loadingText="Updating..."
                            text="Update Password"
                        />
                    </div>
                </form>
            </div>

        </div>
    );
};

export default ChangePassword;