import useConfig from "antd/es/config-provider/hooks/useConfig";
import axios, { AxiosInstance } from "axios";
import { useCallback, useState } from "react";

interface ApiOptions {
  baseURL?: string;
  timeoutRequest?: number; // ✅ Perbaikan typo
  contentType?: string;
}

const formatter = (ipAddress?: string) => {
  return `http://${ipAddress}/api`;
};

const useApi = (options: ApiOptions = {}) => {
  const { config } = useConfig(); // Pastikan useConfig() mengembalikan config

  const [baseUrl, setBaseUrl] = useState(
    options.baseURL
      ? formatter(options.baseURL)
      : formatter(config?.server_ip_address) // Tambahkan '?' untuk mencegah error jika undefined
  );
  const [timeoutRequest, setTimeoutRequest] = useState(
    options.timeoutRequest ?? 3000 // ✅ Perbaikan typo
  );
  const [contentType, setContentType] = useState(
    options.contentType ?? "multipart/form-data"
  );

  const getApiInstance = useCallback((): AxiosInstance => {
    return axios.create({
      baseURL: baseUrl,
      timeout: timeoutRequest,
      headers: {
        Accept: "application/json",
        "Content-Type": contentType,
      },
    });
  }, [baseUrl, timeoutRequest, contentType]);

  return {
    apiInstance: getApiInstance(), // ✅ Pastikan tidak dibuat ulang setiap render
    baseUrl,
    setBaseUrl,
    setTimeoutRequest,
    setContentType,
    getApiInstance,
  };
};

export default useApi;
