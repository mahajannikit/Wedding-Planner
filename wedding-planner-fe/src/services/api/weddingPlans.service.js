import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

export const getPublicWeddingPlans = async (params = {}) => {
  const response = await sendRequest({
    url: apiEndPoints.weddingPlansPublic,
    method: methodType.GET,
    auth: false,
    body: params,
  });
  return response;
};

export const getVendorWeddingPlans = async (serverSideToken = "") => {
  const response = await sendRequest({
    url: apiEndPoints.vendorWeddingPlans,
    method: methodType.GET,
    auth: true,
    serverSideToken,
  });
  return response;
};

export const addVendorWeddingPlan = async (body) => {
  const response = await sendRequest({
    url: apiEndPoints.vendorAddPlan,
    method: methodType.POST,
    body,
  });
  if (response?.code) {
    ErrorService.sendOkMessage(response.message || "Plan created");
  }
  return response;
};

export const updateVendorWeddingPlan = async (planId, body) => {
  const response = await sendRequest({
    url: `${apiEndPoints.vendorWeddingPlans}/${planId}`,
    method: methodType.PUT,
    body,
  });
  if (response?.code) {
    ErrorService.sendOkMessage(response.message || "Plan updated");
  }
  return response;
};

export const deleteVendorWeddingPlan = async (planId) => {
  const response = await sendRequest({
    url: `${apiEndPoints.vendorWeddingPlans}/${planId}`,
    method: methodType.DELETE,
  });
  if (response?.code) {
    ErrorService.sendOkMessage(response.message || "Plan deleted");
  }
  return response;
};

export const createBookingRequest = async (body) => {
  const response = await sendRequest({
    url: apiEndPoints.createBooking,
    method: methodType.POST,
    body,
  });
  if (response?.code) {
    ErrorService.sendOkMessage(response.message || "Booking request sent");
  }
  return response;
};
