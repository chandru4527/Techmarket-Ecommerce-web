import { useMutation } from "@tanstack/react-query";
import { postFormData } from "../api/axios";
import Endpoints from "../api/Endpoints";

// Single image upload
const uploadImage = async (file) => {
    if (!(file instanceof File)) {
        throw new Error("Please select a valid image file");
    }

    const formData = new FormData();
    formData.append("file", file, file.name);

    const response = await postFormData(Endpoints.UPLOAD_IMAGE, formData);

    return response?.result?.url || "";
};

export const useUploadImage = () => useMutation({
    mutationFn: uploadImage,
});

// Multiple image upload
const uploadImages = async (images) => {
    if (!Array.isArray(images) || !images.length) {
        throw new Error("Please select images");
    }

    const formData = new FormData();

    images.forEach((image) => {
        const file = image instanceof File ? image : image?.file;

        if (!(file instanceof File)) {
            throw new Error("Invalid image file");
        }

        formData.append("files", file, file.name);
    });

    const response = await postFormData(
        Endpoints.UPLOAD_MULTIPLE_IMAGES,
        formData
    );

    return response?.result || [];
};

export const useUploadImages = () => useMutation({
    mutationFn: uploadImages,
});