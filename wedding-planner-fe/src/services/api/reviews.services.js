import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllReviews = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllReviews,
      body: params,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    throw new Error(error);
  }
};

export const useGetAllReviews = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["reviews", paginationModel, params],
    queryFn: async () => getAllReviews(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.createReview,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Review added successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("reviews");
    },
  });
};

export const useDeleteReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ reviewId, toggle }) => {
      const response = await sendRequest({
        url: apiEndPoints.deleteReview,
        method: methodType.DELETE,
        params: {
          _id: reviewId,
          toggle,
        },
      });
      if (response?.code) {
        ErrorService.sendOkMessage(
          toggle ? "Review active successfully" : "Review deleted successfully"
        );
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("reviews");
    },
  });
};
