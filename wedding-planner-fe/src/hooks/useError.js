import ErrorService from "@src/services/errorService";
import useEffectOnlyOnce from "./useEffectOnlyOnce";

export const useError = (error) => {
  useEffectOnlyOnce(
    () => {
      if (error) {
        ErrorService.handleSeverError(error);
      }
    },
    [],
    () => true
  );
};
