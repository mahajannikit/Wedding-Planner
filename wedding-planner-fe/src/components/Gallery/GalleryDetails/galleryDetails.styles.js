import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  wrapper: {
    height: "auto",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    [MQ.M]: {
      height: "80vh",
    },
  },
  imageWrapper: {
    width: "100%",
    height: "600px",
    background: COLORS.NEUTRAL[50],

    [MQ.M]: {
      height: "100%",
    },

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
    },
  },
  link: {
    display: "inline-block",
    color: COLORS.GLOBAL.BLACK,
    textDecoration: "none",
    "&:hover": {
      color: COLORS.GLOBAL.PRIMARY1,
      textDecoration: "underline",
    },
  },
  whishList: {
    background: COLORS.GLOBAL.SECONDARY2,
    "&:hover": {
      background: COLORS.GLOBAL.SECONDARY2,
    },
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  shareIcon: {
    border: `1px solid ${COLORS.GLOBAL.PRIMARY1}`,
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  tag: {
    cursor: "pointer",
    background: COLORS.GLOBAL.SECONDARY2,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.PRIMARY1,
    },

    "&:hover": {
      transform: "scale(1.1)",

      "& p": {
        textDecoration: "underline",
      },
    },
  },
};
