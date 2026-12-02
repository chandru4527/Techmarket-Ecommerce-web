import React, { useState } from "react";

// form
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// icons
import { MdPerson, MdEmail, MdPhone, MdCalendarToday, MdLocationOn, } from "react-icons/md";

// components
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import ProfileImageUpload from "../../components/ProfileImageUpload";

// hooks
import { useEditUser } from "../../hooks/admin/useUsers";
import { useUploadImage } from "../../hooks/useMedia";

// store
import useModalStore from "../../store/useModalStore";

// utils
import toastify from "../../utils/toastify";

const profileSchema = z.object({
  name: z.string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(30, "Name cannot exceed 30 characters"),

  email: z.string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),

  mobile: z.string()
    .trim()
    .refine(value => value === "" || /^[0-9]{10}$/.test(value), "Enter a valid 10-digit mobile number"),

  gender: z.enum(["male", "female", "other", ""]),

  dateOfBirth: z.string()
    .refine(value => {
      if (!value) return true;

      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

      const date = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return !Number.isNaN(date.getTime()) && date < today;
    }, "Enter a valid date of birth in the past"),

  address: z.object({
    street: z.string().trim().max(100, "Street cannot exceed 100 characters"),
    city: z.string().trim().max(50, "City cannot exceed 50 characters"),
    state: z.string().trim().max(50, "State cannot exceed 50 characters"),
    pincode: z.string()
      .trim()
      .refine(value => value === "" || /^[0-9]{6}$/.test(value), "Enter a valid 6-digit pincode"),
    country: z.string().trim().max(50, "Country cannot exceed 50 characters"),
  }),
});

const UserForm = ({ user = null, formId }) => {

  const { closeModal, setActionLoading } = useModalStore();

  const [selectedImage, setSelectedImage] = useState(null);

  const { mutateAsync: editUser, isPending } = useEditUser();
  const { mutateAsync: uploadImage, isPending: isUploading } = useUploadImage();

  const { register, handleSubmit, control, formState: { errors, isSubmitting }, } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      gender: user?.gender || "",
      dateOfBirth: user?.dateOfBirth ? String(user.dateOfBirth).slice(0, 10) : "",
      address: {
        street: user?.address?.street || "",
        city: user?.address?.city || "",
        state: user?.address?.state || "",
        pincode: user?.address?.pincode || "",
        country: user?.address?.country || "India",
      },
    },
  });

  const onSubmit = async (data) => {
    if (!user?._id) {
      toastify.error("User information not found");
      return;
    }

    try {
      setActionLoading(true);

      let profileImage = user?.profileImage || {
        url: "",
        publicId: "",
      };

      // Upload image only if a new image is selected
      if (selectedImage) {
        const uploadedImage = await uploadImage(selectedImage);

        profileImage = {
          url: uploadedImage.url,
          publicId: uploadedImage.publicId || "",
        };
      }

      const payload = {
        ...data,
        profileImage,
      };

      // Update user with mutation callbacks
      editUser(
        { id: user._id, data: payload },
        {
          onSuccess: () => {
            toastify.success("User updated successfully!");
            closeModal();
            setActionLoading(false);
          },
          onError: (error) => {
            toastify.error(
              error?.response?.data?.message || "Failed to update user"
            );
            setActionLoading(false);
          },
        }
      );
    } catch (error) {
      toastify.error(
        error?.response?.data?.message ||
        error?.message ||
        "Image upload failed"
      );
      setActionLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} id={formId} className="space-y-5">

      {/* Profile Image */}
      <div className="flex justify-center items-center">
        <ProfileImageUpload
          value={user?.profileImage?.url}
          onChange={setSelectedImage}
          disabled={isSubmitting || isPending}
          loading={isUploading}
        />
      </div>

      {/* Personal Information */}
      <div>
        <h3 className="mb-4 text-sm font-semibold text-gray-800">
          Personal Information
        </h3>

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
            placeholder="Enter email address"
            icon={MdEmail}
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Mobile Number"
            type="tel"
            placeholder="Enter mobile number"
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
      </div>

      {/* Address Information */}
      <div>
        <h3 className="mb-4 text-sm font-semibold text-gray-800">
          Address Information
        </h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Street"
            placeholder="Enter street address"
            icon={MdLocationOn}
            error={errors.address?.street?.message}
            {...register("address.street")}
          />

          <Input
            label="City"
            placeholder="Enter city"
            error={errors.address?.city?.message}
            {...register("address.city")}
          />

          <Input
            label="State"
            placeholder="Enter state"
            error={errors.address?.state?.message}
            {...register("address.state")}
          />

          <Input
            label="Pincode"
            placeholder="Enter 6-digit pincode"
            error={errors.address?.pincode?.message}
            {...register("address.pincode")}
          />

          <Input
            label="Country"
            placeholder="Enter country"
            error={errors.address?.country?.message}
            {...register("address.country")}
          />
        </div>
      </div>
      
    </form>
  );
};

export default UserForm;