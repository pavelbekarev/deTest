import axios from "axios";

const defaultEndpoint = "https://68c3c96181ff90c8e61a0337.mockapi.io/api";

export const api = axios.create({
  baseURL: defaultEndpoint,
  headers: {
    "Content-Type": "application/json",
  },
});
