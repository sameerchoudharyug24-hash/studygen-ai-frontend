import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const generateStudyMaterial = async (file) => {
  const formData = new FormData();
  formData.append("pdf", file);

  const response = await API.post("/api/study/generate", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};