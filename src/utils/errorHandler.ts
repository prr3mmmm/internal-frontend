import axios from "axios";

export function getApiErrorMessage(
  error: unknown
): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Unable to connect to the server. Please try again.";
    }

    switch (error.response.status) {
      case 400:
        return "Invalid information. Please check your inputs.";

      case 401:
        return "Authentication failed. Please sign in again.";

      case 403:
        return "You do not have permission to perform this action.";

      case 404:
        return "The requested resource was not found.";

      case 409:
        return "This record may already exist or conflict with existing data.";

      case 422:
        return "Please check the information you entered.";

      case 429:
        return "Too many requests. Please try again later.";

      case 500:
        return "Server error. Please try again later.";

      default:
        return "The request could not be completed.";
    }
  }

  return "Something went wrong. Please try again.";
}