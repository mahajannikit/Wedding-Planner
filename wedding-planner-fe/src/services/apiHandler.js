import axios from "axios";
import Cookies from "js-cookie";
import { AppConfig } from "./_appConfig";
import { methodType } from "./apiEndpoints";
import ErrorService from "./errorService";

const baseUrl = AppConfig.baseURL;

const api = axios.create({
  baseURL: baseUrl,
});

export const sendRequest = async ({
  url,
  body = null,
  auth = true,
  params = null,
  method = "GET",
  serverSideToken = "",
}) => {
  const reqMethod = method.toLowerCase();
  const cookieToken =
    typeof window !== "undefined" ? Cookies.get("token") : undefined;
  const token = serverSideToken || cookieToken || "";

  const config = {
    method,
    url,
  };

  if (
    reqMethod === methodType.PUT ||
    reqMethod === methodType.PATCH ||
    reqMethod === methodType.POST ||
    reqMethod === methodType.DELETE
  ) {
    if (body) {
      config.data = body;
    }
    // this is for the case where in post api we are sending id as query params and data as body
    if (params) {
      config.params = params;
    }
  }

  if (method.toLocaleLowerCase() === methodType.GET) {
    config.params = body;
  }

  if (body instanceof FormData) {
    config.headers = {
      "Content-Type": "multipart/form-data",
    };
  } else {
    config.headers = {
      "Content-Type": "application/json; charset=utf-8",
    };
  }

  if (token && auth) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers["ngrok-skip-browser-warning"] = "23rsdc";

  try {
    const response = await api(config);
    // Use ErrorService to handle the response
    ErrorService.handleResponse(response);

    return {
      ...response.data,
      status: response.status,
    };
  } catch (error) {
    ErrorService.handleResponse(error?.response);
    return {
      code: false,
      status: error?.response?.status || 500,
      result: null,
    };
  }
};
