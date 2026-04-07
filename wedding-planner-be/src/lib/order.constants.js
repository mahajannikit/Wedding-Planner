export const PAYMENT_STATUS = {
  SUCCESS: "success",
  FAILURE: "failed",
  PENDING: "pending",
};

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRM: "confirmed",
  PROCESS: "in_process",
  CANCELLED: "cancelled",
  DISPATCHED: "dispatched",
  COMPLETED: "completed",
};

export const PAYMENT_DETAILS = ["method", "card", "bank", "wallet", "vpa"];
export const ERROR_DETAILS = [
  "error_code",
  "error_description",
  "error_source",
  "error_reason",
  "error_step",
];
