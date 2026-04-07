import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  profileCard: {
    maxWidth: "auto",
    margin: "auto",
    padding: SPACING.SIZE_16,

    [MQ.S]: {
      maxWidth: "400px",
    },
  },
  labelBoxStyles: {
    width: "100%",
  },
  labelParaStyles: {
    color: COLORS.GLOBAL.PRIMARY2,
    wordBreak: "break-word",
  },
};
