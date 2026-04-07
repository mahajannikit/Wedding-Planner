import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllFilters = async (params = {}) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllFilters,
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
export const createAndUpdateFilter = async ({ body, _id }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createFilter,
      params: {
        ...(_id ? { _id } : {}),
      },
      body,
      method: _id ? methodType.PUT : methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage(
        _id ? "Filter Updated successfully" : "Filter created successfully"
      );
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteFilter = async (filterId) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteFilter,
      params: {
        _id: filterId,
      },
      method: methodType.DELETE,
    });
    if (code) {
      ErrorService.sendOkMessage("Filter deleted");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

// @ react-query fns
export const useGetAllFilters = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["filters", paginationModel, params],
    queryFn: async () => getAllFilters(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateAndUpdateFilters = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAndUpdateFilter,
    onSuccess: () => {
      queryClient.invalidateQueries("filters");
    },
  });
};

export const useDeleteFilter = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFilter,
    onSuccess: () => {
      queryClient.invalidateQueries("filters");
    },
  });
};
