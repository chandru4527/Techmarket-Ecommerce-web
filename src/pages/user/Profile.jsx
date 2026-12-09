import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

// form
import { Controller, useForm } from "react-hook-form";

// icons
import { MdPerson, MdCalendarToday, MdLocationOn, MdEdit, MdLockReset, MdArrowForward, MdClose, } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";

// components
import Badge from "../../components/Badge";
import Button from "../../components/Button";
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import ProfileImageUpload from "../../components/ProfileImageUpload";

// hooks
import { useCurrentUser } from "../../hooks/useAuth";
// import { useUploadImage } from "../../hooks/useMedia";
import { useUpdateProfile } from "../../hooks/user/useProfile";

// utils
import { formatDate } from "../../utils/formatters";
import toastify from "../../utils/toastify";

// image
import images from "../../theme/images";

const Profile = () => {

  const [isEditing, setIsEditing] = useState(false);

  const { data: user, isloading, isError } = useCurrentUser();
  // const { mutateAsync: uploadImg, isPending } = useUploadImage();

  const { mutate, isPending } = useUpdateProfile();

  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting }, } = useForm({
    defaultValues: {
      name: user?.name || "",
      username: user?.userName || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      gender: user?.gender || "male",
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth.slice(0, 10) : "",
      street: user?.address?.street || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      pincode: user?.address?.pincode || "",
    },
  });

  const onSubmit = (data) => {
    const payload = {
      name: data.name,
      mobile: data.mobile,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth || null,
      address: {
        street: data.street,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      },
    };

    mutate(payload, {
      onSuccess: (res) => {
        setIsEditing(false);
        toastify.success(res?.message || "Profile updated successfully!");
      },
      onError: (error) => {
        toastify.error(
          error?.response?.data?.message || "Failed to update profile!"
        );
      },
    });
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-md border border-gray-100"
      >
        <div
          className="flex flex-col gap-5 bg-cover bg-center bg-no-repeat p-4 sm:flex-row sm:items-center sm:justify-between"
          style={{ backgroundImage: `url(${images.banners.profile})` }}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <ProfileImageUpload edit={false} value={user?.profileImage || images.users.avatar} helperText={false} />
            </div>

            <div className="min-w-0 text-white">
              <h2 className="truncate text-xl font-bold uppercase">{user?.name}</h2>
              <p className="mt-1 text-sm text-white/70">{user?.email}</p>
              <Badge text={user?.role} variant="success" className="mt-2" />
            </div>
          </div>


          <Button
            type="button"
            text={isEditing ? "cancel" : "Edit Profile"}
            icon={isEditing ? MdClose : MdEdit}
            variant=""
            onClick={isEditing ? handleCancel : () => setIsEditing(true)}
            className="border border-white bg-white text-blue-600 hover:bg-white"
          />

        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 bg-blue-50/60 px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <MdCalendarToday className="text-[#015BFA]" size={17} />
            Member since <span className="font-semibold">{formatDate(user?.createdAt)}</span>
          </div>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
              <MdPerson size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#061336]">Personal Information</h3>
              <p className="text-xs text-gray-400">Manage your personal details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              readOnly={!isEditing}
              disabled={user?.uid}
              {...register("name", {
                required: "Full name is required",
                minLength: {
                  value: 3,
                  message: "Name must contain at least 3 characters",
                },
              })}
              error={errors.name?.message}
            />

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              readOnly={Boolean(!user?.uid) || !isEditing}
              disabled={user?.uid}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              error={errors.email?.message}
              helperText={user?.uid ? "Google account email cannot be changed" : ""}
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone number"
              readOnly={!isEditing}
              {...register("mobile", {
                required: "mobile number is required",
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: "Enter a valid 10-digit mobile number",
                },
              })}
              error={errors.mobile?.message}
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
                  disabled={!isEditing}
                  options={[
                    { label: "Male", value: "male" },
                    { label: "Female", value: "female" },
                    { label: "Other", value: "other" },
                  ]}
                />
              )}
            />

            <Input
              label="Date of Birth"
              type="date"
              readOnly={!isEditing}
              {...register("dateOfBirth")}
            />
          </div>
        </section>

        <div className="border-t border-gray-100" />

        <section>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
              <MdLocationOn size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#061336]">Address Information</h3>
              <p className="text-xs text-gray-400">Manage your delivery address details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <Input
                label="Street Address"
                placeholder="Enter your street address"
                readOnly={!isEditing}
                {...register("street", {
                  required: "Street is required",
                })}
                error={errors.address?.message}
              />
            </div>

            <Input
              label="City"
              placeholder="Enter your city"
              readOnly={!isEditing}
              {...register("city", {
                required: "City is required",
              })}
              error={errors.city?.message}
            />

            <Input
              label="State"
              placeholder="Enter your state"
              readOnly={!isEditing}
              {...register("state", {
                required: "State is required",
              })}
              error={errors.state?.message}
            />

            <Input
              label="Pincode"
              placeholder="Enter your pincode"
              readOnly={!isEditing}
              {...register("pincode", {
                required: "Pincode is required",
                pattern: {
                  value: /^\d{6}$/,
                  message: "Enter a valid 6-digit pincode",
                },
              })}
              error={errors.pincode?.message}
            />
          </div>
        </section>

        {isEditing && (
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <Button
              type="button"
              variant="secondary"
              text="Cancel"
              disabled={isPending}
              onClick={handleCancel}
            />
            <Button
              type="submit"
              variant="success"
              disabled={isPending}
              loading={isPending}
              loadingText="Saving..."
              text="Save Changes"
            />
          </div>
        )}
      </form>

      {user?.uid ? (
        <section className="rounded-md border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
              <MdLockReset size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#061336]">Account Security</h3>
              <p className="text-xs text-gray-400">Your account is secured with Google</p>
            </div>
            <FcGoogle size={24} className="ml-auto shrink-0" />
          </div>
          <p className="mt-3 text-sm text-gray-500">
            You signed in using your Google account. Manage your password and security settings directly through Google.
          </p>
        </section>
      ) : (
        <section className=" border border-gray-200 p-3 rounded-md">
          <div className="mb-2 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50 text-[#015BFA]">
              <MdLockReset size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#061336]">Password Change</h3>
              <p className="text-xs text-gray-400">Manage your account security</p>
            </div>
          </div>

          <div className="bg-white">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500">
                Keep your account secure by updating your password regularly.
              </p>

              <Link
                to="/account/change-password"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-[#015BFA] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Change Password
                <MdArrowForward size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

export default Profile;