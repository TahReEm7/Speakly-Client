import axios from "axios";

export const uploadImageToImgbb = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;

  try {
    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
      formData
    );
    if (res.data.success) {
      return res.data.data.url;
    } else {
      throw new Error("Image upload failed");
    }
  } catch (error) {
    console.error("Imgbb error:", error);
    throw new Error("Upload failed");
  }
};

