import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  infoWrapper: {
    position: "absolute",
    maxWidth: "200px",
    padding: SPACING.SIZE_08,
    right: SPACING.SIZE_16,
    bottom: SPACING.SIZE_16,
    background: COLORS.GLOBAL.SECONDARY2,

    [MQ.M]: {
      padding: SPACING.SIZE_16,
    },

    "& img": {
      width: "100%",
      height: "20px",
      objectFit: "contain",
    },
  },
  link: {
    color: COLORS.GLOBAL.PRIMARY2,
    "&:hover": {
      textDecoration: "underline",
    },
  },
};
