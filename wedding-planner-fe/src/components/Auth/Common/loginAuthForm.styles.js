import { MQ } from "@src/lib/constants/breakpoints";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  forgotPasswordBtn: {
    fontWeight: 300,
    "&:hover": {
      textDecoration: "underline",
    },
  },
  resetPasswordContainer: {
    display: "flex",
    direction: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  resetPasswordPaper: {
    padding: SPACING.SIZE_24,
    [MQ.XL]: {
      width: "30vw",
    },
  },
};
