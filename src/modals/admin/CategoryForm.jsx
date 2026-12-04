import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// icons
import { MdCategory, MdMessage } from "react-icons/md";

// components
import Input from "../../components/forms/Input";
import Textarea from "../../components/forms/Textarea";
import Switch from "../../components/forms/Switch";

// hooks
import { useCreateCategory, useUpdateCategory } from "../../hooks/admin/useCategories";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import toastify from "../../utils/toastify";

const createCategorySchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
    description: z.string().trim().max(500, "Description cannot exceed 500 characters"),
    order: z.coerce.number().int("Order must be a whole number").min(0, "Order cannot be negative"),
    isActive: z.boolean(),
});

const updateCategorySchema = createCategorySchema;

const CategoryForm = ({ category = null, mode = "add", formId }) => {

    const { closeModal, setActionLoading } = useModalStore();
    const { mutateAsync: createCategory } = useCreateCategory();
    const { mutateAsync: updateCategory } = useUpdateCategory();
    const isEdit = mode === "edit";

    const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(isEdit ? updateCategorySchema : createCategorySchema),
        mode: "onChange",
        defaultValues: {
            name: category?.name || "",
            description: category?.description || "",
            order: category?.order ?? 0,
            isActive: category?.isActive ?? true,
        },
    });

    const isActive = watch("isActive");

    const onSubmit = async (formData) => {
        setActionLoading(true);

        try {
            const response = isEdit
                ? await updateCategory({ id: category._id, data: formData })
                : await createCategory(formData);

            toastify.success(
                response?.message || `Category ${isEdit ? "updated" : "created"} successfully`
            );
            closeModal();
        } catch (error) {
            toastify.error(
                error?.response?.data?.message || error?.message || "Something went wrong"
            );
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            <Input
                label="Category Name"
                placeholder="Enter category name"
                icon={MdCategory}
                {...register("name")}
                error={errors.name?.message}
            />

            <Textarea
                label="Description"
                placeholder="Enter category description"
                icon={MdMessage}
                rows={3}
                {...register("description")}
                error={errors.description?.message}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                    label="Display Order"
                    type="number"
                    placeholder="Enter display order"
                    {...register("order")}
                    error={errors.order?.message}
                />

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-800">
                            Category Status
                        </p>
                        <p className="text-xs text-gray-500">
                            Enable or disable this category
                        </p>
                    </div>
                    <Switch
                        checked={isActive}
                        activeColor="bg-green-600"
                        onChange={(value) => setValue("isActive", value, {
                            shouldDirty: true,
                            shouldValidate: true,
                        })}
                    />
                </div>
            </div>
        </form>
    );
};

export default CategoryForm;