import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getStatesAPI = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getStates,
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

export const createAndUpdateStateAPI = async ({ body, _id }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.createState,
      body,
      method: _id ? methodType.PATCH : methodType.POST,
      params: {
        _id,
      },
    });

    if (response?.code) {
      ErrorService.sendOkMessage(response?.message);
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const deleteStatesAPI = async (_id) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.deleteState,
      method: methodType.DELETE,
      params: {
        _id,
      },
    });

    if (response?.code) {
      ErrorService.sendOkMessage(response?.message);
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getCitiesAPI = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getCities,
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

export const createAndUpdateCitiesAPI = async ({ _id, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.createCity,
      body,
      method: _id ? methodType.PUT : methodType.POST,
      params: {
        _id,
      },
    });

    if (response?.code) {
      ErrorService.sendOkMessage(response?.message);
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const deleteCitiesAPI = async (_id) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.deleteCity,
      method: methodType.DELETE,
      params: {
        _id,
      },
    });

    if (response?.code) {
      ErrorService.sendOkMessage(response?.message);
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

// @React Query Fns
export const useGetAllStates = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["states", params, paginationModel],
    queryFn: async () => getStatesAPI(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateAndUpdateStates = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAndUpdateStateAPI,
    onSuccess: () => {
      queryClient.invalidateQueries("states");
    },
  });
};

export const useDeleteState = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteStatesAPI,
    onSuccess: () => {
      queryClient.invalidateQueries("states");
    },
  });
};

export const useGetAllCities = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["cities", paginationModel, params],
    queryFn: async () => getCitiesAPI(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateAndUpdateCity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAndUpdateCitiesAPI,
    onSuccess: () => {
      queryClient.invalidateQueries("cities");
    },
  });
};

export const useDeleteCity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCitiesAPI,
    onSuccess: () => {
      queryClient.invalidateQueries("cities");
    },
  });
};
