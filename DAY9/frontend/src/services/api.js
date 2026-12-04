
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendChatMessage = async (message) => {
  const response = await api.post("/ai/chat", { message });
  return response.data;
};

export default api;
