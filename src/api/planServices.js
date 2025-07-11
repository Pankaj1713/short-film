// src/services/ApiService.js
import axios from "axios";

const ApiService = {
  fetchData: async ({ url, method = "get", data = {}, headers = {} }) => {
    try {
      const response = await axios({
        url,
        method,
        data,
        headers,
        baseURL: import.meta.env.VITE_API_BASE_URL,
      });

      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default ApiService;
