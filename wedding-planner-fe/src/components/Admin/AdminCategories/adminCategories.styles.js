import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  uploadButton: {
    background: COLORS.NEUTRAL[100],
    color: COLORS.GLOBAL.PRIMARY1,
    "&:hover": {
      background: COLORS.NEUTRAL[100],
    },
  },
  label: {
    marginLeft: SPACING.SIZE_04,
    "& .MuiCheckbox-root": {
      color: COLORS.GLOBAL.PRIMARY1,
      fontSize: FONT_SIZES.small,
    },
  },
};
