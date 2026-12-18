import { useRef, useState } from "react";

// Icons
import { MdCloudUpload, MdClose, MdImage } from "react-icons/md";

// Components
import EmptyState from "./EmptyState";
import Loader from "../components/Loader";

const ProductImageUpload = ({
    value = [],
    onChange,
    multiple = true,
    maxFiles = 4,
    maxSize = 5,
    accept = "image/png,image/jpeg,image/webp",
    error,
    loading = false,
}) => {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const allowedTypes = accept.split(",").map((type) => type.trim());
    const maxAllowed = multiple ? maxFiles : 1;

    // Handle selected files
    const handleFiles = (files) => {
        if (loading) return;

        const selectedFiles = Array.from(files || []);
        const remainingSlots = multiple ? maxFiles - value.length : 1;
        const validFiles = [];
        let message = "";

        selectedFiles.forEach((file) => {
            if (!allowedTypes.includes(file.type)) {
                message = "Only JPG, PNG, and WEBP images are allowed.";
            } else if (file.size > maxSize * 1024 * 1024) {
                message = `${file.name} exceeds the ${maxSize} MB size limit.`;
            } else if (
                value.some(
                    (item) => item.name === file.name && item.size === file.size
                ) ||
                validFiles.some(
                    (item) => item.name === file.name && item.size === file.size
                )
            ) {
                message = `${file.name} has already been selected.`;
            } else {
                validFiles.push(file);
            }
        });

        const filesToAdd = validFiles.slice(
            0,
            Math.max(0, remainingSlots)
        );

        if (validFiles.length > remainingSlots) {
            message = `You can upload a maximum of ${maxAllowed} images.`;
        }

        const newFiles = filesToAdd.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
            name: file.name,
            size: file.size,
        }));

        onChange?.(
            multiple
                ? [...value, ...newFiles]
                : newFiles.slice(0, 1)
        );

        setErrorMessage(message);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    // Remove image
    const removeImage = (index) => {
        if (loading) return;

        const image = value[index];

        if (image?.preview?.startsWith("blob:")) {
            URL.revokeObjectURL(image.preview);
        }

        onChange?.(
            value.filter((_, i) => i !== index)
        );

        setErrorMessage("");
    };

    return (
        <div className="w-full space-y-3">
            {/* File Input */}
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                hidden
                disabled={loading}
                onChange={(event) => handleFiles(event.target.files)}
            />

            {/* Upload Area */}
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => {
                    event.preventDefault();

                    if (!loading) {
                        setDragging(true);
                    }
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);

                    if (!loading) {
                        handleFiles(event.dataTransfer.files);
                    }
                }}
                disabled={loading || value.length >= maxAllowed}
                className={`relative flex w-full flex-col items-center justify-center rounded-md border-2 border-dashed px-4 py-6 text-center transition sm:py-8 cursor-pointer ${dragging
                    ? "border-blue-600 bg-blue-600/5"
                    : "border-gray-300 hover:border-blue-600 hover:bg-gray-50"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
            >
                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <Loader variant="dots" text="Uploading..." color="green" />
                    </div>
                ) : (
                    <>
                        <MdCloudUpload
                            size={36}
                            className="text-blue-600 sm:text-[42px]"
                        />

                        <span className="mt-2 text-sm font-semibold text-gray-700">
                            Click to upload or drag and drop
                        </span>

                        <span className="mt-1 text-xs text-gray-500">
                            JPG, PNG, WEBP · Maximum {maxSize} MB per image
                        </span>

                        <span className="mt-1 text-xs text-gray-500">
                            {value.length}/{maxAllowed} images selected
                        </span>
                    </>
                )}
            </button>

            {/* Validation Error */}
            {(errorMessage || error) && (
                <p className="text-xs text-red-500">
                    {errorMessage || error}
                </p>
            )}

            {/* Image Preview */}
            {value.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {value.map((image, index) => (
                        <div
                            key={`${image.name}-${index}`}
                            className="group relative aspect-square w-full overflow-hidden rounded-md border border-gray-200 bg-gray-50"
                        >
                            <img
                                src={image.preview || image.url}
                                alt={image.name || `Product image ${index + 1}`}
                                className="h-full w-full object-cover"
                            />

                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                    <Loader variant="dots" text="Uploading..." color="green" />
                                </div>
                            )}

                            {/* Primary Image */}
                            {index === 0 && (
                                <span className="absolute bottom-2 left-2 rounded-md bg-blue-600 px-2 py-1 text-[10px] font-medium text-white sm:text-xs">
                                    Primary
                                </span>
                            )}

                            {/* Remove Image */}
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                disabled={loading}
                                aria-label={`Remove image ${index + 1}`}
                                className="absolute right-1 top-1 cursor-pointer rounded-full bg-red-600 p-1.5 text-white shadow transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <MdClose size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {value.length === 0 && (
                <EmptyState
                    icon={MdImage}
                    variant="minimal"
                    size="sm"
                    title="No images"
                    description="No product images added yet."
                />
            )}
        </div>
    );
};

export default ProductImageUpload;