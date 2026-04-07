import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

// Wedding tales crud
export const getAllWeddingTales = async ({ queryParams, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllWeddingTales,
      method: methodType.POST,
      body,
      params: queryParams,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getWeddingTale = async ({ _id, slug }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getWeddingTale,
      body: {
        ...(_id ? { _id } : {}),
        ...(slug ? { slug } : {}),
      },
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const createWeddingTale = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createWeddingTale,
      body,
      method: methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage("Wedding Tale created successfully");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const updateWeddingTale = async ({ body, _id }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.updateWeddingTale,
      params: {
        _id,
      },
      body,
      method: methodType.PATCH,
    });
    if (code) {
      ErrorService.sendOkMessage("Wedding tale updated");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteWeddingTale = async (_id) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteWeddingTale,
      params: {
        _id,
      },
      method: methodType.DELETE,
    });
    if (code) {
      ErrorService.sendOkMessage("Wedding tale deleted");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

// @ react-query fn
export const useGetAllWeddingTales = (params, body, initialData, paginationModel) =>
  useQuery({
    queryKey: ["weddingTales", paginationModel, params, body],
    queryFn: async () =>
      getAllWeddingTales({
        queryParams: params,
        body,
      }),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });
export const useCreateWeddingTale = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWeddingTale,
    onSuccess: () => {
      queryClient.invalidateQueries(["weddingTales"]);
    },
  });
};

export const useUpdateWeddingTale = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateWeddingTale,
    onSuccess: () => {
      queryClient.invalidateQueries("weddingTales");
    },
  });
};

export const useDeleteWeddingTale = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWeddingTale,
    onSuccess: () => {
      queryClient.invalidateQueries("weddingTales");
    },
  });
};
