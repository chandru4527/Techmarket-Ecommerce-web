import React, { useState } from "react";

// icons
import {
    MdPerson,
    MdEmail,
    MdPhone,
    MdCalendarToday,
    MdWc
} from "react-icons/md";

// form
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// components
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import ProfileImageUpload from "../../components/ProfileImageUpload";

// hooks
import { useUpdateProfile } from "../../hooks/admin/useAdminProfile";
import { useUploadImage } from "../../hooks/useMedia";

// store
import useModalStore from "../../store/useModalStore";

// utils
import toastify from "../../utils/toastify";

const profileSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters"),

    email: z.string()
        .trim()
        .min(1, "Email is required")
        .email("Enter a valid email address"),

    mobile: z.string()
        .trim()
        .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

    gender: z.enum(["male", "female", "other"])
        .or(z.literal("")),

    dateOfBirth: z.string()
        .refine(value => !value || (
            /^\d{4}-\d{2}-\d{2}$/.test(value) &&
            !Number.isNaN(Date.parse(value)) &&
            new Date(value).toISOString().slice(0, 10) === value &&
            value < new Date().toISOString().slice(0, 10)
        ), "Enter a valid date of birth in the past"),
});

const EditProfile = ({ admin, formId }) => {
    const { closeModal, setActionLoading } = useModalStore();

    const [selectedImage, setSelectedImage] = useState(null);

    const { mutateAsync: updateProfile } = useUpdateProfile();
    const { mutateAsync: uploadImage, isPending: isUploading } = useUploadImage();

    const { register, handleSubmit, control, formState: { errors } } = useForm({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            profileImage: admin?.profileImage || "",
            name: admin?.name || "",
            email: admin?.email || "",
            mobile: admin?.mobile || "",
            gender: admin?.gender || "",
            dateOfBirth: admin?.dateOfBirth
                ? String(admin.dateOfBirth).slice(0, 10)
                : "",
        },
    });

    const onSubmit = async (formData) => {
        setActionLoading(true);

        try {
            const payload = { ...formData };

            if (selectedImage) {
                const imageUrl = await uploadImage(selectedImage);
                payload.profileImage = imageUrl;
            }

            await updateProfile(payload);

            toastify.success("Profile updated successfully!");
            closeModal();

        } catch (error) {
            toastify.error(
                error?.response?.data?.message || error?.message || "Failed to update profile."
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
            {/* Profile Image */}
            <div className="flex justify-center">
                <ProfileImageUpload
                    value={admin?.profileImage}
                    onChange={setSelectedImage}
                    disabled={isUploading}
                    loading={isUploading}
                />
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    icon={MdPerson}
                    error={errors.name?.message}
                    {...register("name")}
                />

                <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email address"
                    icon={MdEmail}
                    error={errors.email?.message}
                    {...register("email")}
                />

                <Input
                    label="Mobile Number"
                    type="tel"
                    placeholder="Enter your mobile number"
                    icon={MdPhone}
                    error={errors.mobile?.message}
                    {...register("mobile")}
                />

                <Input
                    label="Date of Birth"
                    type="date"
                    icon={MdCalendarToday}
                    error={errors.dateOfBirth?.message}
                    {...register("dateOfBirth")}
                />

                <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                        <Select
                            label="Gender"
                            name={field.name}
                            value={field.value}
                            onChange={field.onChange}
                            options={[
                                { label: "Male", value: "male" },
                                { label: "Female", value: "female" },
                                { label: "Other", value: "other" },
                            ]}
                            error={errors.gender?.message}
                        />
                    )}
                />

            </div>
            
        </form>
    );
};

export default EditProfile;