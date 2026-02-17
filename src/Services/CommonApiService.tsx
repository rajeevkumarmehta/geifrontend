import axios, { AxiosRequestConfig, AxiosError } from "axios";

const baseURL = process.env.REACT_APP_API_BASE_URL;
const api = axios.create({ baseURL });

const makeApiCall = async (
  endPoint: string,
  method: string,
  data?: any | null,
  headers: {} = {}
): Promise<any> => {
  try {
    const config: AxiosRequestConfig = {
      method,
      url: `${endPoint}`,
      data,
      headers,
    };
    const response = await api(config);
    return response.data;
  } catch (error: any) {
    handleApiError(error);
  }
};

const handleApiError = (error: AxiosError) => {
  console.error("An error occurred:", error.message);
  if (error.response && error.response.status === 401) {
    console.log("Unauthorized access");
  }
  throw error;
};

export default makeApiCall;

// let token = sessionStorage.getItem("token");
export const headers = (token: any) => {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};
