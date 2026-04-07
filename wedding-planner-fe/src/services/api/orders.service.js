import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.createOrder,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("orders");
    },
  });
};

export const useCreateSubscriptionOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.venderSubscriptionOrder,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("orders");
    },
  });
};
