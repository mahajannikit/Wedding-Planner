import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  footerWrapper: {
    paddingBottom: 0,
    background: "url(/assets/svg/landscape.svg) no-repeat",
    backgroundSize: "contain",
    backgroundPosition: "bottom",
  },
  footerLogoWrapper: {
    "& p": {
      opacity: 0.6,
    },
    "& img": {
      width: 100,

      [MQ.M]: {
        width: 120,
      },
    },
  },
  divider: {
    borderBottomColor: COLORS.GLOBAL.GRAY_10,
  },
  footerNeedHelpWrapper: {
    "& h4": {
      color: COLORS.PRIMARY.main,
      fontSize: FONT_SIZES.small,
      lineHeight: 1.1,
      [MQ.M]: {
        fontSize: FONT_SIZES.medium,
      },
    },
    "& p": {
      opacity: 0.6,
    },
  },
  footerEmailUsWrapper: {
    borderRadius: RADIUS.RADIUS_20,
    background: COLORS.GLOBAL.ACCENT1,
    padding: SPACING.SIZE_32,

    "& h2": {
      fontSize: FONT_SIZES.large,
      [MQ.M]: {
        fontSize: FONT_SIZES.xLarge,
      },
    },

    "& h4,h2": {
      color: COLORS.GLOBAL.PRIMARY1,
    },

    "& .MuiInputBase-root": {
      borderColor: COLORS.GLOBAL.WHITE,
    },
  },
  footerLinkSectionWrapper: {
    flex: 1,
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  linkSectionHeading: {
    color: COLORS.PRIMARY.main,
  },
  linkSectionLinks: {
    "& a": {
      textDecoration: "none",
      color: COLORS.GLOBAL.BLACK,
      opacity: 0.6,

      "&:hover": {
        textDecoration: "underline",
      },
    },
  },
  footerBottomWrapper: {
    padding: `${SPACING.SIZE_08} 0`,
    "& a": {
      fontWeight: "bold",
      color: COLORS.PRIMARY.main,
      textDecoration: "none",

      "&:hover": {
        textDecoration: "underline",
      },
    },

    "& a.icon-button": {
      border: `1px solid ${COLORS.PRIMARY.main}`,
    },
  },
  footerCopyRightSection: {
    background: COLORS.PRIMARY.main,

    "& p": {
      color: COLORS.GLOBAL.WHITE,

      "& a": {
        color: COLORS.GLOBAL.WHITE,
      },
    },
  },
  textField: {
    flex: 1,

    "& input": {
      background: COLORS.GLOBAL.WHITE,
    },
  },
  contactButton:{
    height:"3.5rem"
  }
};
