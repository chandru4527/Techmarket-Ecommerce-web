import React, { useState } from "react";

// form
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// icons
import { MdTitle, MdSort, MdLink, MdChat } from "react-icons/md";

// components
import Input from "../../components/forms/Input";
import Textarea from "../../components/forms/Textarea";
import Switch from "../../components/forms/Switch";
import BannerImageUpload from "../../components/BannerImageUpload";

// hooks
import { useCreateBanner, useUpdateBanner } from "../../hooks/admin/useAdminBanners";
import { useUploadImage } from "../../hooks/useMedia";

// store
import useModalStore from "../../store/useModalStore";

// utils
import toastify from "../../utils/toastify";

const bannerSchema = z.object({
  image: z.string().trim().min(1, "Banner image is required"),
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(150, "Title cannot exceed 150 characters"),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(500, "Description cannot exceed 500 characters"),
  link: z.string().trim().min(1, "Redirect link is required"),
  order: z.coerce.number().int("Display order must be a whole number").min(0, "Display order cannot be negative"),
  isActive: z.boolean(),
});

const BannerForm = ({ banner = null, mode = "add", formId }) => {
  const { closeModal, setActionLoading } = useModalStore();

  const [bannerImage, setBannerImage] = useState(null);

  const { mutateAsync: createBanner, isPending: isCreating } = useCreateBanner();
  const { mutateAsync: updateBanner, isPending: isUpdating } = useUpdateBanner();
  const { mutateAsync: uploadImage, isPending: isUploading } = useUploadImage();

  const isLoading = isCreating || isUpdating || isUploading;

  const { register, handleSubmit, watch, control, setValue, formState: { errors }, } = useForm({
    resolver: zodResolver(bannerSchema),
    mode: "onChange",
    defaultValues: {
      image: banner?.image || "",
      title: banner?.title || "",
      description: banner?.description || "",
      link: banner?.link || "/shop",
      order: banner?.order ?? 0,
      isActive: banner?.isActive ?? true,
    },
  });

  const onSubmit = async (formData) => {
    setActionLoading(true);

    try {
      let imageUrl = formData.image;

      if (bannerImage) {
        imageUrl = await uploadImage(bannerImage);
      }

      const payload = {
        ...formData,
        image: imageUrl,
        order: Number(formData.order),
      };

      if (mode === "edit") {
        await updateBanner({
          id: banner._id,
          data: payload,
        });
      } else {
        await createBanner(payload);
      }

      toastify.success(`Banner ${mode === "edit" ? "updated" : "created"} successfully`);
      closeModal();
    } catch (error) {
      toastify.error(error?.message || "Failed to save banner");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-5">

      <BannerImageUpload
        loading={isLoading}
        value={watch("image")}
        onChange={(file) => {
          setBannerImage(file);

          if (file) {
            setValue("image", "selected-image", {
              shouldValidate: true,
              shouldDirty: true,
            });
          }
        }}
      />

      <Input
        label="Banner Title"
        placeholder="Enter banner title"
        icon={MdTitle}
        iconClassName="text-blue-600"
        error={errors.title?.message}
        disabled={isLoading}
        {...register("title")}
      />

      <Textarea
        label="Description"
        icon={MdChat}
        placeholder="Enter banner description"
        rows={3}
        error={errors.description?.message}
        disabled={isLoading}
        {...register("description")}
      />

      <Input
        label="Redirect Link"
        placeholder="/shop or /products"
        icon={MdLink}
        error={errors.link?.message}
        disabled={isLoading}
        {...register("link")}
      />

      <Input
        label="Display Order"
        type="number"
        icon={MdSort}
        error={errors.order?.message}
        disabled={isLoading}
        {...register("order")}
      />

      <Switch
        size="md"
        label="Active Banner"
        description="Enable or disable this banner on the home page."
        name="isActive"
        control={control}
        activeColor="bg-green-600"
        inactiveColor="bg-gray-300"
      />
    </form>
  );
};

export default BannerForm;