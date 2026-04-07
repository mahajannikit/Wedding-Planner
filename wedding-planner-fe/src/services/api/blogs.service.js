import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

// Blog crud
export const getAllBlogs = async (params) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllBlogs,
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

export const getBlog = async ({ _id, slug }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getBlog,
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

export const createBlog = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.createBlog,
      body,
      method: methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage("Blog created successfully");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const updateBlog = async ({ body, blogId }) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.updateBlog,
      params: {
        _id: blogId,
      },
      body,
      method: methodType.PATCH,
    });
    if (code) {
      ErrorService.sendOkMessage("Blog updated");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteBlog = async (blogId) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteBlog,
      params: {
        _id: blogId,
      },
      method: methodType.DELETE,
    });
    if (code) {
      ErrorService.sendOkMessage("Blog deleted");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

// @ react-query handlers
export const useGetAllBlogs = (params, initialData, paginationModel) =>
  useQuery({
    queryKey: ["blogs", paginationModel, params],
    queryFn: async () => getAllBlogs(params),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries(["blogs"]);
    },
  });
};

export const useUpdateBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateBlog,
    onSuccess: () => {
      queryClient.invalidateQueries("blogs");
    },
  });
};

export const useDeleteBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries("blogs");
    },
  });
};
