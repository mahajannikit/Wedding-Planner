import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getVendorDashboardData = async (authToken) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.vendorDashboard,
      serverSideToken: authToken,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    ErrorService.handleSeverError(error);
  }
  return null;
};

export const getVendorDasboardGraph = async ({ token, filter }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.vendorDashboardGraph,
      serverSideToken: token,
      body: {
        filter,
      },
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    ErrorService.handleSeverError(error);
  }
  return null;
};

export const getAdminDashboardData = async (token)=>{
  try {
    const response = await sendRequest({
      url: apiEndPoints.adminDashboardData,
      serverSideToken: token,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    ErrorService.handleSeverError(error);
  }
  return null;
}
export const getAdminPieChartData = async (token)=>{
  try {
    const response = await sendRequest({
      url: apiEndPoints.adminDashboardGraphData,
      serverSideToken: token,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    ErrorService.handleSeverError(error);
  }
  return null;
}
// @ these will be called on client side
export const useGetDashboardData = () =>
  useQuery({
    queryKey: ["vendorDashboardData"],
    queryFn: async () => getVendorDashboardData(),
  });

export const useGetDashboardGraphData = ({ params, initialData }) =>
  useQuery({
    queryKey: ["vendorDashboardGraphData", params],
    queryFn: async () => getVendorDasboardGraph(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });
