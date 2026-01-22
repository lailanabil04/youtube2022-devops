import axios from "axios";

export const makeRequest = axios.create({
  baseURL: "http://backend:8800/api",
});
