import { toast } from "react-toastify";
import { isServerSide } from "./_appConfig";

export default class ErrorService {
  static handleResponse(response) {
    if (!response) return false;

    const { status, data } = response;

    // Handling the specific success case
    if (status === 200 && data.code === true) {
      return true;
    }

    // Handling the specific case where status is 200 but code is false
    if (status === 200 && data.code === false) {
      // Display an error message based on the response or a default message
      const errorMessage = data.message || "Operation failed. Please try again.";
      this.sendErrorMessage(errorMessage);
      return false;
    }

    // Handle other HTTP statuses and error cases
    if (status >= 400 && status < 500) {
      if (status === 404) {
        this.sendWarnMessage("Invalid API");
      } else if (status === 409 || status === 403) {
        this.sendWarnMessage(data?.message || "Access Denied");
      } else if (status === 401) {
        // eslint-disable-next-line no-console
        console.error(data?.message);
      } else {
        this.sendErrorMessage(data?.message || "Client Error");
      }
      return false;
    }
    if (status === 500) {
      this.sendErrorMessage("Something went wrong!");
      return false;
    }

    this.sendErrorMessage(data.message || "Unexpected Error");
    return false;
  }

  static handleSeverError(error) {
    // eslint-disable-next-line no-console
    console.error("Unexpected error:", error || "500");
    this.logError("An unexpected error occurred."); // Assuming this is a global service for logging

    // Define a generic error structure
    const errorResponse = {
      code: false,
      result: null,
      message: error?.message || "unexpected error occurred !!",
      status: error?.status || 500,
    };

    // Return detailed error info if server-side, else null
    return isServerSide ? errorResponse : null;
  }

  static handleSeverResponse(response) {
    return isServerSide ? response : null;
  }

  static displayAlert(type, message = "Something went wrong") {
    toast[type](message, {
      position: "top-right",
    });
  }

  static logError(msg) {
    this.displayAlert("error", msg);
  }

  static sendOkMessage(msg) {
    this.displayAlert("success", msg);
  }

  static sendErrorMessage(msg) {
    this.displayAlert("error", msg);
  }

  static sendWarnMessage(msg) {
    this.displayAlert("warn", msg);
  }
}
