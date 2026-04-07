import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  cardWrapper: {
    height: "100%",
    "& .MuiCardContent-root": {
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      gap: SPACING.SIZE_16,
    },
  },
};
