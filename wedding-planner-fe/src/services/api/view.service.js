// import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const incrementView = async (incrementData) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.incrementView,
      body: incrementData,
    });
    if (code) {
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const incrementVendorView = async(vendorId)=>{
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.incrementVendorView,
      body: vendorId,
      method:methodType.POST
    });
    if (code) {
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
}
export const useVendorIncrementView = ()=>{
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: incrementVendorView,
    onSuccess: () => {
      queryClient.invalidateQueries("vendorIncrement");
    },
  });
}
