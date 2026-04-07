import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  wrapper: {
    marginTop: "65px",
    height: "100%",
    overflowY: "auto",
    position: "relative",

    [MQ.S]: {
      marginTop: "80px",
    },
  },
  backButton: {
    fontWeight: 400,
    color: COLORS.GLOBAL.GRAY_60,
    backgroundColor: COLORS.GLOBAL.WHITE,
    borderRadius: 0,
    justifyContent: "flex-start",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  parentMenuLabel: {
    position: "relative",
    display: "inline-block",
    "&::before": {
      content: "''",
      position: "absolute",
      height: "2px",
      bottom: 0,
      width: "100%",
      background: COLORS.GLOBAL.SECONDARY2,
    },
  },
  venuesMegaMenuListHeading: {
    borderLeft: "2px solid",
    borderColor: COLORS.GLOBAL.PRIMARY1,
    paddingLeft: SPACING.SIZE_08,
    fontSize: FONT_SIZES.small,
    fontWeight: 400,
    color: `${COLORS.PRIMARY.main} !important`,

    "&:hover": {
      borderColor: COLORS.GLOBAL.PRIMARY2,
    },
  },
  venuesMegaMenuListLinks: {
    paddingLeft: SPACING.SIZE_08,
    "& a": {
      fontSize: FONT_SIZES.small,
    },
  },
  styledImage: {
    height: "300px",
    cursor: "pointer",
  },
  badgeStyle: {
    cursor: "pointer",
    "& svg":{
      // color:COLORS.GLOBAL.ACCENT1
    }
  },
};
