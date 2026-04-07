import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  gridSection: {
    paddingTop: SPACING.SIZE_32,
  },
  listHeading: {
    borderLeft: `2px solid ${COLORS.PRIMARY.main}`,
    paddingLeft: SPACING.SIZE_08,
    fontSize: FONT_SIZES.small,
    fontWeight: 400,
    color: `${COLORS.PRIMARY.main} !important`,
  },
  listLinks: {
    "& a": {
      textDecoration: "none",
      color: COLORS.GLOBAL.BLACK,
      opacity: 0.6,

      "&:hover": {
        textDecoration: "underline",
      },
    },
  },
  btn: {
    textAlign: "left",
    [MQ.M]: {
      textAlign: "center",
    },
  },
  arrowIconButton: {
    color: COLORS.GLOBAL.SECONDARY2,
    "& svg": {
      color: COLORS.GLOBAL.SECONDARY2,
    },
  },
};
