import { COLORS } from "@src/lib/constants/colors";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  needHelpWrapper: {
    "& h2": {
      color: COLORS.PRIMARY.main,
      fontSize: FONT_SIZES.large,
    },
    "& p": {
      opacity: 0.6,
    },
  },
};
