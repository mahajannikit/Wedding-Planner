import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_WEIGHT } from "@src/lib/constants/typography";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  cardWrapper: {
    maxWidth: 345,
    overflow: "hidden",
    "& p": {
      margin: 0,
    },
    [MQ.M]: {
      maxWidth: 500,
    },
  },
  cardContent: {
    padding: `${SPACING.SIZE_24} !important`,

    "& h5": {
      width: "100%",
      wordBreak: "break-word",
    },
  },
  labelBoxStyles: {
    width: "100%",
  },
  labelHeaderStyles: {
    color: COLORS.PRIMARY.main,
    fontWeight: FONT_WEIGHT.semiBold,
  },
  labelParaStyles: {
    color: COLORS.GLOBAL.GRAY_60,
    fontWeight: FONT_WEIGHT.medium,
    wordBreak: "break-word",
  },
  anchorStyle: {
    cursor: "pointer",
    color: COLORS.GLOBAL.GRAY_60,
    textDecoration: "none",
    display: "block",
    "&:hover": {
      textDecoration: "underline",
      // fontWeight:FONT_WEIGHT.semiBold
    },
  },
  tabsWrapper: {
    position: "sticky",
    top: 96,
    zIndex: 1100,
    backgroundColor: COLORS.GLOBAL.WHITE,
  },
  tabPanelWrapper: {
    padding: `${SPACING.SIZE_16} 0`,
  },
  paginationWrapper: {
    "& button": {
      minWidth: SPACING.SIZE_48,
      borderRadius: RADIUS.RADIUS_20,
      ...generateFlexStyles({
        align: "center",
        justify: "center",
      }),
    },
  },
};
