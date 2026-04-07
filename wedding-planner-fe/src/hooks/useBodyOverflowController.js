import { useEffect } from "react";

export const useBodyOverflowControl = () => {
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const modal = document.querySelector(".MuiModal-root");
      if (modal) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      document.body.style.overflow = "auto"; // Reset on cleanup
    };
  }, []);
};
