import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isServerSide } from "../_appConfig";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getAllUsers = async ({ authToken, params }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllUsers,
      auth: true,
      body: params,
      serverSideToken: authToken,
    });

    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const deleteUser = async (id, status) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.deleteUser,
      auth: true,
      method: methodType.DELETE,
      params: {
        _id: id,
        status,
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

export const getAllVendors = async ({ queryParams = {}, body = {} }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllVendors,
      method: methodType.POST,
      params: queryParams,
      body,
      auth: false,
    });
    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};
export const getAllVendorsByBudget = async ({ queryParams = {}, body = {} }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getAllVendorsByBudget,
      method: methodType.POST,
      params: queryParams,
      body,
      auth: false,
    });

    if (response?.code) {
      return isServerSide ? response : response.result;
    }
    return isServerSide ? response : null;
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};
export const getVendorId = async (vendorSlug) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getVendorId,
      method: methodType.GET,
      body: {
        vendorSlug,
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
export const updateVendorDetails = async ({ id, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.vendorUpdate,
      auth: true,
      method: methodType.PUT,
      body,
      params: {
        _id: id,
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

export const updateUserDetails = async ({ id, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.updateUser,
      method: methodType.PUT,
      body,
      params: {
        _id: id,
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

export const changePassword = async ({ id, body }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.changePassword,
      method: methodType.PATCH,
      body,
      params: {
        _id: id,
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

export const updateVendorActiveStatus = async ({ id, status }) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.vendorStatusUpdate,
      auth: true,
      method: methodType.PATCH,
      body: {
        activeStatus: status,
      },
      params: {
        _id: id,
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
export const getUserData = async (_id) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getUserDetails,
      auth: true,
      body: {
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
export const getVendorData = async (_id) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.getVendorDetails,
      auth: true,
      body: {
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

export const verifyEmail = async (verificationToken) => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.userEmailVerification,
      body: {
        token: verificationToken,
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

export const sendVerificationEmail = async () => {
  try {
    const response = await sendRequest({
      url: apiEndPoints.resendVerificationMail,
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
// @React-Query fns

export const useGetAllVendors = (params, body, initialData) =>
  useQuery({
    queryKey: ["vendors", params, body],
    queryFn: async () =>
      getAllVendors({
        queryParams: params,
        body,
      }),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useGetAllVendorsByBudget = (params, body, initialData) =>
  useQuery({
    queryKey: ["vendors", params, body],
    queryFn: async () =>
      getAllVendorsByBudget({
        queryParams: params,
        body,
      }),
    initialData: () => initialData,
    placeholderData: keepPreviousData,
  });

export const useUpdateVendor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateVendorDetails,
    onSuccess: () => {
      queryClient.invalidateQueries("vendors");
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateUserDetails,
    onSuccess: () => {
      queryClient.invalidateQueries("users");
    },
  });
};

export const useChangePassword = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      queryClient.invalidateQueries("users");
    },
  });
};

export const useUpdateVendorActiveStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateVendorActiveStatus,
    onSuccess: () => {
      queryClient.invalidateQueries("vendors");
    },
  });
};

export const useEmailVerification = (verificationToken) =>
  useQuery({
    queryKey: ["verificationToken", verificationToken],
    queryFn: async () => verifyEmail(verificationToken),
  });

export const useCareerFormQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (body) => {
      const formData = new FormData();
      formData.append("queryType", body.queryType);
      formData.append("message", body.queryData.message);
      formData.append("resume", body.queryData.resume); // Attach the resume file
      formData.append("userName", body.userInfo.userName);
      formData.append("email", body.userInfo.email);
      formData.append("phoneNumber", body.userInfo.phoneNumber);

      try {
        const response = await sendRequest({
          url: apiEndPoints.careerFormSubmit,
          method: methodType.POST,
          body: formData,
        });

        return response || null;
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error submitting career form:", error);
        throw error; // Ensures error is caught by `onError`
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries("careerForms");
    },
    onError: (error) => {
      // eslint-disable-next-line no-console
      console.error("Failed to submit career form:", error);
      // Additional error handling can be placed here, if needed
    },
  });
};
