import React, { useRef, useState } from "react";

// icons
import { MdImage, MdEdit, MdCloudUpload } from "react-icons/md";

// components
import Image from "../components/media/Image";
import Button from "../components/Button";
import Loader from "../components/Loader";

const BannerImageUpload = ({
    value,
    onChange,
    maxSizeMB = 5,
    helperText = `JPG, PNG or WEBP. Max size: ${maxSizeMB}MB.`,
    disabled = false,
    loading = false,
}) => {
    const inputRef = useRef(null);
    const [preview, setPreview] = useState(value || "");
    const [error, setError] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError("");

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Please select a JPG, PNG, or WEBP image.");
            e.target.value = "";
            return;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            setError(`Image size must not exceed ${maxSizeMB}MB.`);
            e.target.value = "";
            return;
        }

        const imageUrl = URL.createObjectURL(file);

        setPreview((previous) => {
            if (previous?.startsWith("blob:")) {
                URL.revokeObjectURL(previous);
            }
            return imageUrl;
        });

        onChange?.(file);
        e.target.value = "";
    };

    return (
        <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                    Banner Image <span className="text-red-500">*</span>
                </label>
                {preview && (
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                        Image Preview
                    </span>
                )}
            </div>

            <div className={`group relative h-40 w-full overflow-hidden rounded-md border-2 bg-gray-50 transition-all sm:h-48 md:h-56 ${
                preview
                    ? "border-gray-200"
                    : "border-dashed border-blue-200 hover:border-blue-500"
            }`}>
                {preview ? (
                    <>
                        <Image
                            src={preview}
                            alt="Banner preview"
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                        <div className="absolute bottom-3 right-3">
                            <Button
                                type="button"
                                icon={MdEdit}
                                iconSize={16}
                                onClick={() => inputRef.current?.click()}
                                disabled={disabled || loading}
                                className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-[#015BFA] shadow-lg hover:bg-blue-50 disabled:opacity-50"
                            >
                                Change Image
                            </Button>
                        </div>
                    </>
                ) : (
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        disabled={disabled || loading}
                        className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center transition-colors hover:bg-blue-50/50 disabled:cursor-not-allowed"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#015BFA]">
                            <MdCloudUpload size={30} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-gray-700">
                                Click to upload banner image
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                                Select an image from your device
                            </p>
                        </div>
                    </button>
                )}

                {loading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/60">
                        <Loader
                            variant="dots"
                            text="Uploading..."
                            color="green"
                        />
                    </div>
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={disabled || loading}
                className="hidden"
            />

            {helperText && (
                <p className="text-xs text-gray-500">
                    <MdImage className="mr-1 inline-block" size={15} />
                    {helperText}
                </p>
            )}

            {error && (
                <p className="text-sm text-red-500" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

export default BannerImageUpload;