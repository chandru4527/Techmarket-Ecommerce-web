import { useMemo, useState } from "react";

// forms
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Icons
import { MdAdd, MdClose, MdDelete, MdInventory2, MdOutlineCategory, MdChat, MdCurrencyRupee } from "react-icons/md";

// Components
import Input from "../../components/forms/Input";
import Select from "../../components/forms/Select";
import Textarea from "../../components/forms/Textarea";
import Switch from "../../components/forms/Switch";
import Button from "../../components/Button";
import Container from "../../components/Container";
import ProductImageUpload from "../../components/ProductImageUpload";

// Hooks
import { useCreateProduct, useUpdateProduct } from "../../hooks/admin/useProducts";
import { useUploadImages } from "../../hooks/useMedia";

// Store
import useModalStore from "../../store/useModalStore";

// Utils
import toastify from "../../utils/toastify";
import { formatCurrency } from "../../utils/formatters";

const productSchema = z.object({
    name: z.string().trim().min(3, "Product name must contain at least 3 characters"),
    brand: z.string().trim().min(1, "Brand is required"),
    category: z.string().min(1, "Please select a category"),
    subCategory: z.string().trim(),
    description: z.string().trim().min(20, "Enter at least 20 characters"),
    price: z.coerce.number().positive("Price must be greater than 0"),
    discountPrice: z.preprocess(
        (value) => value === "" || value === null || value === undefined ? null : Number(value),
        z.number().positive("Discount price must be greater than 0").nullable()
    ),
    stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
    warranty: z.string().trim(),
    isActive: z.boolean(),
    isFeatured: z.boolean(),
    images: z.array(z.any()).min(1, "Upload at least one product image").max(4, "Maximum 4 images allowed"),
    tags: z.array(z.string()),
    highlights: z.array(z.string()),
    specifications: z.array(
        z.object({
            key: z.string(),
            value: z.string(),
        })
    ),
}).refine(
    (data) => data.discountPrice === null || data.discountPrice < data.price,
    {
        message: "Discount price must be less than the original price",
        path: ["discountPrice"],
    }
);

const defaultValues = {
    name: "",
    brand: "",
    category: "",
    subCategory: "",
    description: "",
    price: "",
    discountPrice: "",
    stock: 0,
    warranty: "6 Month Warranty",
    isActive: true,
    isFeatured: false,
    images: [],
    tags: [],
    highlights: [],
    specifications: [],
};

// Prepare form values
const getProductValues = (mode, product) => {
    if (mode !== "edit" || !product?._id) {
        return defaultValues;
    }

    return {
        name: product.name || "",
        brand: product.brand || "",
        category: product.category?._id || product.category || "",
        subCategory: product.subCategory || "",
        description: product.description || "",
        price: product.price ?? "",
        discountPrice: product.discountPrice ?? "",
        stock: product.stock ?? 0,
        warranty: product.warranty || "6 Month Warranty",
        isActive: product.isActive ?? true,
        isFeatured: product.isFeatured ?? false,
        images: (product.images || []).map((image) => ({
            ...image,
            preview: image.url,
            name: image.alt || "Product image",
            size: 0,
        })),
        tags: product.tags || [],
        highlights: product.highlights || [],
        specifications: Object.entries(product.specifications || {}).map(
            ([key, value]) => ({
                key,
                value: String(value),
            })
        ),
    };
};

const ProductForm = ({ mode = "add", product = null, categories = [], formId, }) => {

    const { closeModal, setActionLoading } = useModalStore();

    const { mutateAsync: createProduct } = useCreateProduct();
    const { mutateAsync: updateProduct } = useUpdateProduct();
    const { mutateAsync: uploadImages, isPending: isUploading, } = useUploadImages();

    const [tagInput, setTagInput] = useState("");
    const [highlightInput, setHighlightInput] = useState("");
    const [specification, setSpecification] = useState({
        key: "",
        value: "",
    });

    const initialValues = useMemo(
        () => getProductValues(mode, product),
        [mode, product]
    );

    const { register, handleSubmit, control, watch, setValue, formState: { errors }, } = useForm({
        resolver: zodResolver(productSchema),
        defaultValues: initialValues,
    });

    const images = watch("images") || [];
    const tags = watch("tags") || [];
    const highlights = watch("highlights") || [];
    const specifications = watch("specifications") || [];

    const price = Number(watch("price")) || 0;
    const discountPrice = Number(watch("discountPrice")) || 0;

    const savedPrice = price - discountPrice;

    const discountPercentage = price > 0 && discountPrice > 0
        ? Math.round(((price - discountPrice) / price) * 100)
        : 0;

    // Add tag
    const addTag = () => {
        const tag = tagInput.trim();

        if (!tag || tags.some((item) => item.toLowerCase() === tag.toLowerCase())) {
            return;
        }

        setValue("tags", [...tags, tag], { shouldDirty: true });
        setTagInput("");
    };

    // Remove tag
    const removeTag = (tagToRemove) => {
        setValue(
            "tags",
            tags.filter((tag) => tag !== tagToRemove),
            { shouldDirty: true }
        );
    };

    // Add highlight
    const addHighlight = () => {
        const highlight = highlightInput.trim();

        if (!highlight || highlights.some((item) => item.toLowerCase() === highlight.toLowerCase())) {
            return;
        }

        setValue("highlights", [...highlights, highlight], { shouldDirty: true });
        setHighlightInput("");
    };

    // Remove highlight
    const removeHighlight = (itemToRemove) => {
        setValue(
            "highlights",
            highlights.filter((item) => item !== itemToRemove),
            { shouldDirty: true }
        );
    };

    // Add specification
    const addSpecification = () => {
        const key = specification.key.trim();
        const value = specification.value.trim();

        if (!key || !value) return;

        if (specifications.some((item) => item.key.toLowerCase() === key.toLowerCase())) {
            toastify.error("Specification already exists");
            return;
        }

        setValue(
            "specifications",
            [...specifications, { key, value }],
            { shouldDirty: true }
        );

        setSpecification({ key: "", value: "" });
    };

    // Remove specification
    const removeSpecification = (index) => {
        setValue(
            "specifications",
            specifications.filter((_, itemIndex) => itemIndex !== index),
            { shouldDirty: true }
        );
    };

    // Submit
    const onSubmit = async (values) => {
        try {
            setActionLoading(true);

            // Get newly selected image files
            const newImageFiles = values.images
                .map((image) => image instanceof File ? image : image?.file)
                .filter((file) => file instanceof File);

            // Upload new images
            let uploadedImages = [];

            if (newImageFiles.length > 0) {
                uploadedImages = await uploadImages(newImageFiles);
            }

            // Preserve existing and newly uploaded image order
            let uploadedIndex = 0;

            const finalImages = values.images.map((image) => {
                const file = image instanceof File ? image : image?.file;

                if (file instanceof File) {
                    const uploadedImage = uploadedImages[uploadedIndex++];

                    if (!uploadedImage?.url) {
                        throw new Error("Image upload failed");
                    }

                    return {
                        url: uploadedImage.url,
                        alt: values.name,
                    };
                }

                return {
                    url: image.url,
                    alt: image.alt || values.name,
                };
            });

            // Prepare product data
            const productData = {
                name: values.name,
                brand: values.brand,
                category: values.category,
                subCategory: values.subCategory,
                description: values.description,
                price: values.price,
                discountPrice: values.discountPrice || null,
                stock: values.stock,
                warranty: values.warranty,
                isActive: values.isActive,
                isFeatured: values.isFeatured,
                images: finalImages,
                tags: values.tags,
                highlights: values.highlights,
                specifications: Object.fromEntries(
                    values.specifications.map(({ key, value }) => [key, value])
                ),
            };

            // Add or update product
            if (mode === "edit") {
                await updateProduct({
                    id: product._id,
                    data: productData,
                });

                toastify.success("Product updated successfully!");
            } else {
                await createProduct(productData);

                toastify.success("Product added successfully!");
            }

            closeModal();
        } catch (error) {
            toastify.error(
                error?.response?.data?.message ||
                error?.message ||
                `Failed to ${mode === "edit" ? "update" : "add"} product`
            );
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Product Images */}
            <Container className="p-0 shadow-none border-none">
                <Controller
                    name="images"
                    control={control}
                    render={({ field }) => (
                        <ProductImageUpload
                            value={field.value || []}
                            onChange={field.onChange}
                            multiple
                            maxFiles={4}
                            maxSize={5}
                            accept="image/jpeg,image/png,image/webp"
                            error={errors.images?.message}
                            loading={isUploading}
                        />
                    )}
                />
            </Container>

            {/* Basic Information */}
            <Container className="space-y-4 p-4 shadow-none">
                <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                    <MdInventory2 className="text-[#015BFA]" size={20} />
                    Basic Information
                </h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <Input
                        label="Product Name"
                        placeholder="Enter product name"
                        error={errors.name?.message}
                        {...register("name")}
                    />

                    <Input
                        label="Brand"
                        placeholder="Enter brand name"
                        error={errors.brand?.message}
                        {...register("brand")}
                    />

                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select
                                label="Category"
                                name={field.name}
                                value={field.value}
                                onChange={field.onChange}
                                options={categories}
                                placeholder="Select category"
                                error={errors.category?.message}
                            />
                        )}
                    />

                    <Input
                        label="Sub Category"
                        placeholder="Enter sub category"
                        error={errors.subCategory?.message}
                        {...register("subCategory")}
                    />

                    <Input
                        label="Stock Quantity"
                        type="number"
                        min="0"
                        placeholder="Enter stock quantity"
                        error={errors.stock?.message}
                        {...register("stock")}
                    />

                    <Input
                        label="Warranty"
                        placeholder="Example: 1 Year Warranty"
                        error={errors.warranty?.message}
                        {...register("warranty")}
                    />

                    <Controller
                        name="isActive"
                        control={control}
                        render={({ field }) => (
                            <Switch
                                label="Active"
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                activeColor="bg-green-600"
                                size="md"
                            />
                        )}
                    />

                    <Controller
                        name="isFeatured"
                        control={control}
                        render={({ field }) => (
                            <Switch
                                label="Featured"
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                activeColor="bg-green-600"
                                size="md"
                            />
                        )}
                    />

                </div>

                <Textarea
                    label="Product Description"
                    icon={MdChat}
                    rows={4}
                    placeholder="Enter complete product description"
                    error={errors.description?.message}
                    {...register("description")}
                />
            </Container>

            {/* Pricing */}
            <Container className="space-y-4 p-4 shadow-none">
                <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                    <MdCurrencyRupee className="text-[#015BFA]" size={20} />
                    Pricing Information
                </h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <Input
                        label="Original Price (₹)"
                        type="number"
                        min="0"
                        placeholder="Enter original price"
                        error={errors.price?.message}
                        {...register("price")}
                    />

                    <Input
                        label="Discount Price (₹)"
                        type="number"
                        min="0"
                        placeholder="Enter discount price"
                        error={errors.discountPrice?.message}
                        {...register("discountPrice")}
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-md border border-blue-100 bg-linear-to-br from-blue-50 to-white p-4">
                        <p className="text-sm font-medium text-gray-500">
                            Calculated Discount
                        </p>
                        <p className="mt-2 text-3xl font-bold text-[#015BFA]">
                            {discountPercentage}%
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            Discount on original price
                        </p>
                    </div>

                    <div className="rounded-md border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-4">
                        <p className="text-sm font-medium text-gray-500">
                            Customer Savings
                        </p>
                        <p className="mt-2 text-3xl font-bold text-emerald-600">
                            {formatCurrency(savedPrice)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            Amount saved per purchase
                        </p>
                    </div>
                </div>

            </Container>

            {/* Tags */}
            <Container className="space-y-4 p-4 shadow-none">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                        <MdOutlineCategory className="text-[#015BFA]" size={20} />
                        Product Tags
                    </h3>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {tags.length} Tags
                    </span>
                </div>

                <div className="flex gap-2">
                    <div className="flex-1">
                        <Input
                            value={tagInput}
                            onChange={(event) => setTagInput(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    addTag();
                                }
                            }}
                            placeholder="Type a tag and press Enter..."
                        />
                    </div>
                    <Button
                        type="button"
                        variant="success"
                        icon={MdAdd}
                        onClick={addTag}
                        disabled={!tagInput.trim()}
                        text="Add"
                    />
                </div>

                <div className="min-h-10 p-2">
                    {tags.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-sm font-medium text-blue-700 shadow-sm"
                                >
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => removeTag(tag)}
                                        aria-label={`Remove ${tag}`}
                                        className="ml-1 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-blue-400 transition hover:bg-red-50 hover:text-red-500"
                                    >
                                        <MdClose size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center text-center text-sm text-gray-400">
                            No tags added yet. Add tags to help customers discover products.
                        </div>
                    )}
                </div>

            </Container>

            {/* Highlights */}
            <Container className="space-y-4 p-4 shadow-none">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                        <MdOutlineCategory className="text-[#015BFA]" size={20} />
                        Product Highlights
                    </h3>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {highlights.length} Highlights
                    </span>
                </div>

                <div className="flex gap-2">
                    <div className="flex-1">
                        <Input
                            value={highlightInput}
                            onChange={(event) => setHighlightInput(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    addHighlight();
                                }
                            }}
                            placeholder="Enter a product highlight..."
                        />
                    </div>
                    <Button
                        type="button"
                        text="Add"
                        variant="success"
                        icon={MdAdd}
                        onClick={addHighlight}
                        disabled={!highlightInput.trim()}
                    />
                </div>

                <div className="min-h-10 space-y-2">
                    {highlights.length > 0 ? (
                        highlights.map((item, index) => (
                            <div
                                key={`${item}-${index}`}
                                className="flex items-center justify-between gap-3 rounded-md border border-gray-100 bg-white px-3 py-2.5 shadow-sm"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-[#015BFA]">
                                        {index + 1}
                                    </span>
                                    <span className="text-sm font-medium text-gray-700">
                                        {item}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeHighlight(item)}
                                    aria-label={`Remove ${item}`}
                                    className="shrink-0 rounded-md p-1.5 transition hover:bg-red-50 text-red-500 cursor-pointer"
                                >
                                    <MdDelete size={18} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="flex min-h-14 items-center justify-center text-center text-sm text-gray-400">
                            No highlights added yet. Add key product features.
                        </div>
                    )}
                </div>

            </Container>

            {/* Specifications */}
            <Container className="space-y-4 p-4 shadow-none">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                        <MdOutlineCategory className="text-[#015BFA]" size={20} />
                        Specifications
                    </h3>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {specifications.length} Items
                    </span>
                </div>

                {/* Add Specification */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input
                        value={specification.key}
                        onChange={(event) =>
                            setSpecification({
                                ...specification,
                                key: event.target.value,
                            })
                        }
                        placeholder="Property (e.g. Color)"
                    />

                    <Input
                        value={specification.value}
                        onChange={(event) =>
                            setSpecification({
                                ...specification,
                                value: event.target.value,
                            })
                        }
                        placeholder="Value (e.g. Black)"
                    />

                    <div className="sm:col-span-2">
                        <Button
                            type="button"
                            text="Add Specification"
                            icon={MdAdd}
                            variant="theme"
                            onClick={addSpecification}
                            disabled={!specification.key.trim() || !specification.value.trim()}
                            className="w-full"
                        />
                    </div>
                </div>

                {/* Specification List */}
                <div className="min-h-20 space-y-2">
                    {specifications.length > 0 ? (
                        specifications.map((item, index) => (
                            <div
                                key={`${item.key}-${index}`}
                                className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 bg-white px-3 py-2.5 shadow-sm"
                            >
                                <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                                    <span className="text-sm font-semibold text-gray-800 capitalize">
                                        {item.key}
                                    </span>
                                    <span className="hidden text-gray-300 sm:block">:</span>
                                    <span className="wrap-break-word text-sm text-gray-600 capitalize">
                                        {item.value}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeSpecification(index)}
                                    aria-label={`Remove ${item.key}`}
                                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition hover:bg-red-50 text-red-500"
                                >
                                    <MdDelete size={18} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="flex min-h-14 items-center justify-center text-center text-sm text-gray-400">
                            No specifications added yet. Add product details such as color, size, and material.
                        </div>
                    )}
                </div>
            </Container>

        </form>
    );
};

export default ProductForm;