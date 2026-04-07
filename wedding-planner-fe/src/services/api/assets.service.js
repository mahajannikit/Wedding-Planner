import { useQuery } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllVendorPortfolioAssets = async (queryParams) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getVendorPortfolio,
      body: queryParams,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getAssetsByTag = async (queryParams, reqBody) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.assetsByTag,
      body: reqBody,
      params: queryParams,
      method: methodType.POST,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getAssetByUrl = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.assetByUrl,
      body: params,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const createVendorPortfolio = async (body, vendorId) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.createVendorPortfolio,
      params: {
        _id: vendorId,
      },
      body,
      method: methodType.POST,
    });
    if (response?.code) {
      ErrorService.sendOkMessage("New asset added successfully");
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const deleteVendorPortfolio = async (body) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.deleteVendorPortfolio,
      body,
      method: methodType.DELETE,
    });
    if (response?.code) {
      ErrorService.sendOkMessage("Asset Deleted successfully");
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getAllData = async (params) => {
  try {
    const response = await sendRequest({
      url: params.apiEndPoint,
      method: params.methodType,
    });
    if (response?.code) {
      ErrorService.sendOkMessage("Data Exported successfully");
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const useGetAllAssets = (params, reqBody) =>
  useQuery({
    queryKey: ["assets", params, reqBody],
    queryFn: async () => getAssetsByTag(params, reqBody), });
