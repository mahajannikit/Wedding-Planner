import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllInvites = async ({ queryParams, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllInvites,
      method: methodType.POST,
      body,
      params: queryParams,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    throw new Error(error);
  }
};

// @react-query handlers
export const useGetAllInvites = (params, body, initialData, paginationModel) =>
  useQuery({
    queryKey: ["invites", paginationModel, params, body],
    queryFn: async () =>
      getAllInvites({
        queryParams: params,
        body,
      }),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateInvite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body) => {
      const response = await sendRequest({
        url: apiEndPoints.createInvite,
        method: methodType.POST,
        body,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Invite added successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("invites");
    },
  });
};

export const useUpdateInvite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ inviteId, formData }) => {
      const response = await sendRequest({
        url: apiEndPoints.updateInvite,
        method: methodType.PUT,
        params: {
          _id: inviteId,
        },
        body: formData,
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Invite updated successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("invites");
    },
  });
};

export const useDeleteInvite = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (inviteId) => {
      const response = await sendRequest({
        url: apiEndPoints.deleteInvite,
        method: methodType.DELETE,
        params: {
          _id: inviteId,
        },
      });
      if (response?.code) {
        ErrorService.sendOkMessage("Invite deleted successfully");
        return isServerSide ? response : response.result;
      }
      return isServerSide ? response : null;
    },
    onSuccess: () => {
      queryClient.invalidateQueries("invites");
    },
  });
};
