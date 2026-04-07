import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllQuestions = async (params, body) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllQuestions,
      method: methodType.POST,
      body,
      params,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const updateQuestion = async ({ body, questionId }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createQuestion,
      params: {
        _id: questionId,
      },
      body,
      auth: true,
      method: "PUT",
    });
    if (code) {
      ErrorService.sendOkMessage("Question updated");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const createQuestion = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createQuestion,
      body,
      auth: true,
      method: "POST",
    });
    if (code) {
      ErrorService.sendOkMessage("Question Created");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteQuestion = async (questionId) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteQuestion,
      params: {
        _id: questionId,
      },
      auth: true,
      method: "DELETE",
    });
    if (code) {
      ErrorService.sendOkMessage("Question deleted");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

// @react-query fns
export const useGetAllQuestions = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["questions", paginationModel, params],
    queryFn: async () => getAllQuestions(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries("questions");
    },
  });
};

export const useUpdateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries("questions");
    },
  });
};

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries("questions");
    },
  });
};
