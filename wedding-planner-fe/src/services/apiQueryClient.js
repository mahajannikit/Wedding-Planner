// src/queryClient.js
import { QueryClient } from "@tanstack/react-query";
import ErrorService from "./errorService";

// Create a query client instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: (error) => {
        ErrorService.handleSeverError(error);
      },
    },
  },
});

export default queryClient;
