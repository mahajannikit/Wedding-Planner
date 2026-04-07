import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  wrapper: {
    width: "100%",
    background: `linear-gradient(180deg,${COLORS.GLOBAL.ACCENT1} 0%, ${COLORS.GLOBAL.WHITE} 100%)`,
  },
  cardBox: {
    flex: 1,
    background: `linear-gradient(136.03deg, ${COLORS.SECONDARY.contrastText} 27.37%, ${COLORS.GLOBAL.WHITE} 71.89%)`,
    borderRadius: RADIUS.RADIUS_20,
    padding: SPACING.SIZE_16,
    position: "relative",

    cursor: "pointer",
    "& .content": {
      marginTop: "auto",
    },

    "& .image-box img": {
      height: "50px",
    },

    "&.rightBox::before": {
      content: '""',
      position: "absolute",
      left: SPACING.SIZE_16,
      top: SPACING.SIZE_16,
      background: "url(/assets/svg/eclipse.svg) no-repeat",
      backgroundSize: "contain",
      width: "50%",
      height: "60px",
    },
    "&.rightBox::after": {
      content: '""',
      position: "absolute",
      right: SPACING.SIZE_16,
      top: SPACING.SIZE_16,
      background: "url(/assets/svg/arrow-top-right.svg) no-repeat",
      backgroundSize: "contain",
      backgroundPosition: "top right",
      width: "50%",
      height: "60px",
      display: "none",
      [MQ.S]: {
        display: "block",
      },
    },

    transition: "0.3s all ease-in-out",
    "&:hover": {
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    },
  },
  forwardIconWrapper: {
    height: "50px",
    minHeight: "50px",
    width: "50px",
    minWidth: "50px",
    borderRadius: "50%",
    border: `3px solid ${COLORS.GLOBAL.PRIMARY1}`,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.SIZE_02,
  },
  forwardIcon: {
    background: COLORS.GLOBAL.PRIMARY1,
    borderRadius: "50%",
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    "& svg": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
  inputBoxWrapper: {
    background: COLORS.SECONDARY.contrastText,
    borderRadius: RADIUS.RADIUS_20,
    position: "relative",

    "& h4": {
      color: COLORS.PRIMARY.main,
      fontWeight: 400,
      // letterSpacing: SPACING.SIZE_03,
    },
  },
  mailIcon: {
    color: COLORS.PRIMARY.main,
  },
  textField: {
    flex: 1,

    "& input": {
      background: COLORS.GLOBAL.WHITE,
    },
  },
  buttonWrapper: {
    "& button": {
      flex: 1,
    },
  },
  contactButton: {
    height: "3.4rem",
  },
};
