import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllTags = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllTags,
      body: {
        ...params,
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

export const getTagDetails = async (reqBody) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getTagDetails,
      method: methodType.POST,
      body: reqBody,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getAllTagsUngrouped = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllTagsUngrouped,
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

export const createAndUpdateTag = async ({ _id, body }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createTag,
      body,
      method: _id ? methodType.PATCH : methodType.POST,
      params: {
        _id,
      },
      auth: true,
    });
    if (code) {
      ErrorService.sendOkMessage(_id ? "Tag Updated" : "Tag Created");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteTag = async (id) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteTag,
      params: {
        _id: id,
      },
      auth: true,
      method: "DELETE",
    });

    if (code) {
      ErrorService.sendOkMessage("Tag deleted");
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

// @ React-query

export const useGetAllTagsUngrouped = (params,initialData) =>
  useQuery({
    queryKey: ["tags", params],
    queryFn: async () => getAllTagsUngrouped(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useGetAllTags = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["tags", paginationModel, params],
    queryFn: async () => getAllTags(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateAndUpdateTags = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAndUpdateTag,
    onSuccess: () => {
      queryClient.invalidateQueries("tags");
    },
  });
};

export const useDeleteTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTag,
    onSuccess: () => {
      queryClient.invalidateQueries("tags");
    },
  });
};
