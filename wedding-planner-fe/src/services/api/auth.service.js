/* eslint-disable indent */
import { userType } from "@src/lib/constants/auth.constants";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiEndPoints } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";
import { isServerSide } from "../_appConfig";

export const userLoginApi = async (body, endpoint = "userLogin") => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints[endpoint],
      body,
      method: "POST",
    });

    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const userSignUpApi = async (body, endpoint = "userSignup") => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints[endpoint],
      body,
      method: "POST",
    });

    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const signOutApi = async () => {
  try {
    const { code, result, message } = await sendRequest({
      url: apiEndPoints.signOut,
      method: "POST",
    });

    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error);
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const sendForgetPasswordMail = async ({ body, USER_TYPE }) => {
  try {
    const { code, result, message } = await sendRequest({
      url:
        USER_TYPE === userType.CUSTOMER
          ? apiEndPoints.userForgetPassword
          : apiEndPoints.vendorForgetPassword,
      body,
      method: "POST",
    });
    if (code) {
      ErrorService.sendOkMessage(message);
      return result;
    }
  } catch (error) {
    ErrorService.logError("An unexpected error occurred.");
  }
  return null;
};

export const resetPasswordVerification = async ({ verificationToken, user }) => {
  const endpoint =
    // eslint-disable-next-line no-nested-ternary
    user?.toLowerCase() === userType.CUSTOMER
      ? `${apiEndPoints.userResetPassword}/${verificationToken}`
      : user.toLowerCase() === userType.VENDOR
      ? `${apiEndPoints.vendorResetPassword}/${verificationToken}`
      : "";

  try {
    const response = await sendRequest({
      url: endpoint,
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

export const resetPassword = async ({ password, _id, user }) => {
  try {
    const endpoint =
      // eslint-disable-next-line no-nested-ternary
      user?.toLowerCase() === userType.CUSTOMER
        ? apiEndPoints.userResetPassword
        : apiEndPoints.vendorResetPassword;

    const response = await sendRequest({
      url: endpoint,
      method: "POST",
      body: { password, _id },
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

export const useResetPassword = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      queryClient.invalidateQueries("resetPassword");
    },
  });
};

export const useForgetPassword = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendForgetPasswordMail,
    onSuccess: () => {
      queryClient.invalidateQueries("forgetPasswordEmailStatus");
    },
  });
};

export const useResetPasswordVerification = (params) =>
  useQuery({
    queryKey: ["verificationToken", params],
    queryFn: async () => resetPasswordVerification(params),
  });
