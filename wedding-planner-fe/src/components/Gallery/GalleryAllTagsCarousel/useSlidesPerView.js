import { useMediaQuery } from "@mui/system";
import { useMemo } from "react";

export const useSlidesPerView = () => {
  const isLgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const isSmUp = useMediaQuery((theme) => theme.breakpoints.up("sm"));

  return useMemo(() => {
    if (isLgUp) return 12;
    if (isMdUp) return 8;
    if (isSmUp) return 5;
    return 4;
  }, [isLgUp, isMdUp, isSmUp]);
};
