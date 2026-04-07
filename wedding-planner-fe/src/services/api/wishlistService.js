import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllWishlist = async ({ params, token }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getWishlist,
      body: {
        ...params,
      },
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

export const toggleWishlist = async (body) => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints.toggleWishlist,
      body,
      method: methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const addToWishlist = async (body) => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints.addWishlist,
      body,
      method: methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const removeFromWishlist = async (body) => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints.removeWishlist,
      body,
      method: methodType.DELETE,
    });
    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const useGetAllWishlist = ({ params, initialData }) =>
  useQuery({
    queryKey: ["wishlist", params, initialData],
    queryFn: async () => getAllWishlist({ params }),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });
export const useToggleWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries(["wishlist"]);
    },
  });
};

export const useAddToWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries(["wishlist"]);
    },
  });
};

export const useRemoveFromWishlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries(["wishlist"]);
    },
  });
};
