import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const uploadImage = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.uploadImage,
      body,
      method: methodType.POST,
    });
    if (code) {
      ErrorService.sendOkMessage("Image uploaded successfully");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};

export const deleteImage = async (body) => {
  try {
    const { code, result } = await sendRequest({
      url: apiEndPoints.deleteImage,
      body,
      method: methodType.DELETE,
    });
    if (code) {
      ErrorService.sendOkMessage("Image deleted successfully");
      return result;
    }
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
  return null;
};
