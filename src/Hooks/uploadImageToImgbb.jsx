// src/Hooks/useImageUpload.js
import { useState } from "react";

const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  // ✅ Securely pull the key from Vite environment variables
  const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;

  const uploadImageToImgbb = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      setUploading(true);
      setError(null);

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      if (data.success) {
        return data.data.display_url;
      } else {
        throw new Error("Image upload failed");
      }
    } catch (err) {
      setError(err.message || "Upload failed");
      console.error("ImgBB Upload Error:", err);
      throw err;
    } finally {
      setUploading(false);
    }
  };

  return { uploadImageToImgbb, uploading, error };
};

export default useImageUpload;
