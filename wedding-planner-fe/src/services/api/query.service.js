import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllQueries = async (token, params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllQueries,
      auth: true,
      body: params,
      serverSideToken: token,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const useGetAllQueries = (params, initialData) =>
  useQuery({
    queryKey: ["queries", params],
    queryFn: async () => getAllQueries(null, params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useRaiseQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.raiseQuery,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Query raised successfully");
        return response;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("queries");
    },
  });
};
export const useRaiseQueryAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.raiseBudgetQueryAdmin,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Query raised successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("queries");
    },
  });
};
export const useSupportQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.raiseSupportQuery,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Query raised successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("queries");
    },
  });
};

export const useDeleteQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (queryId) => {
      const response = await sendRequest({
        url: apiEndPoints.deleteQuery,
        method: methodType.DELETE,
        params: {
          _id: queryId,
        },
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Query deleted successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("queries");
    },
  });
};

export const useResolveQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (queryId) => {
      const response = await sendRequest({
        url: apiEndPoints.resolveQuery,
        method: methodType.PATCH,
        params: {
          _id: queryId,
        },
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Query Resolved successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("queries");
    },
  });
};
