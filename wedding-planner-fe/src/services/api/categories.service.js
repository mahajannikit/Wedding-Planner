import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getVendorCategories = async ({ limit, page, sort, isActive, searchTerm } = {}) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getVendorCategories,
      body: {
        limit,
        page,
        sort,
        isActive,
        searchTerm,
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

export const createVendorCategories = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createVendorCategories,
      body,
      auth: true,
      method: "POST",
    });

    if (code) {
      ErrorService.sendOkMessage("Vendor Category Created");
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const updateVendorCategories = async ({ _id, body }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.updateVendorCategories,
      body,
      params: {
        _id,
      },
      method: "PUT",
    });

    if (code) {
      ErrorService.sendOkMessage("Vendor Category Updated");
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const deleteVendorCategory = async ({ id, active }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteVendorCategories,
      params: {
        _id: id,
        active,
      },
      method: methodType.DELETE,
    });

    if (code) {
      ErrorService.sendOkMessage(
        active ? "Vendor category active successfully" : "Vendor category deleted"
      );
      return result;
    }
  } catch (error) {
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

// @ CommonCategory
export const getCommonCategory = async (params, categoryType) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getCommonCategories,
      body: {
        categoryType,
        limit: params?.limit || 10,
        page: params?.page || 1,
        sort: params?.sort || -1,
        searchTerm: params?.searchTerm || "",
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

export const getCommonCategoryDetail = async (categorySlug) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getCommonCategoryDetails,
      method: methodType.POST,
      body: {
        categorySlug,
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

export const createCommonCategory = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createCommonCategories,
      body,
      auth: true,
      method: "POST",
    });
    if (code) {
      ErrorService.sendOkMessage("Category Created");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const updateCommonCategory = async ({ id, body }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.updateCommonCategory,
      body,
      params: {
        _id: id,
      },
      auth: true,
      method: "PATCH",
    });
    if (code) {
      ErrorService.sendOkMessage("Category Created");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteCommonCategory = async (id) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteCommonCategories,
      params: {
        _id: id,
      },
      auth: true,
      method: "DELETE",
    });

    if (code) {
      ErrorService.sendOkMessage("Category deleted");
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

// @ React-Query
export const useGetAllVendorCategories = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["vendorCategories", paginationModel, params],
    queryFn: async () => getVendorCategories(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateVendorCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createVendorCategories,
    onSuccess: () => {
      queryClient.invalidateQueries("vendorCategories");
    },
  });
};

export const useUpdateVendorCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateVendorCategories,
    onSuccess: () => {
      queryClient.invalidateQueries("vendorCategories");
    },
  });
};

export const useDeleteVendorCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteVendorCategory,
    onSuccess: () => {
      queryClient.invalidateQueries("vendorCategories");
    },
  });
};

export const useGetAllCommonCategories = (params, categoryType, initialData, paginationModel) =>
  useQuery({
    queryKey: ["CommonCategory", paginationModel, params, categoryType],
    queryFn: async () => getCommonCategory(params, categoryType),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateCommonCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCommonCategory,
    onSuccess: () => {
      queryClient.invalidateQueries("CommonCategory");
    },
  });
};

export const useUpdateCommonCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateCommonCategory,
    onSuccess: () => {
      queryClient.invalidateQueries("CommonCategory");
    },
  });
};

export const useDeleteCommonCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCommonCategory,
    onSuccess: () => {
      queryClient.invalidateQueries("CommonCategory");
    },
  });
};
