import cloudinary from "../config/cloudinary.js";

interface UploadResult {
  url: string;
  publicId: string;
}

const uploadImage = async (
  file: Express.Multer.File
): Promise<UploadResult> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "vn-ecommerce/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Image upload failed"));
          return;
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    uploadStream.end(file.buffer);
  });
};

export default uploadImage;