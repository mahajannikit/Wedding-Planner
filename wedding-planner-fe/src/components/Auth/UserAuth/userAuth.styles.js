import { keyframes } from "@emotion/react";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { typography, FONT_SIZES, FONT_WEIGHT } from "@src/lib/constants/typography";

import { generateFlexStyles } from "@src/theme/Global.styles";

const move = keyframes({
  "0%, 49.99%": { opacity: 0, zIndex: 1 },
  "50%, 100%": { opacity: 1, zIndex: 5 },
});

export const styles = {
  wrapper: {
    width: "100%",
    position: "relative",
  },
  container: {
    minHeight: "calc(100vh - 176px)",
    height: "100%",
    borderRadius: RADIUS.RADIUS_20,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    position: "relative",

    "&.active .overlay": {
      transform: "translateX(-100%)",
    },
    "&.active .login-form": {
      opacity: 0,
      transform: "translateX(100%)",
    },
    "&.active .signin-form": {
      opacity: 1,
      zIndex: 5,
      animation: `${move} 0.6s linear`,
      transform: "translateX(100%)",
    },
  },
  googleLoginBtn: {
    "& img": {
      width: "30px",
      marginRight: SPACING.SIZE_03,
    },
  },
  vendorLoginBtn: {
    backgroundColor: COLORS.GLOBAL.SECONDARY2,
    color: COLORS.PRIMARY.main,
  },
  formWrapper: {
    background: COLORS.GLOBAL.WHITE,
    width: "100%",
    height: "100%",
    padding: SPACING.SIZE_24,
    borderRadius: `${RADIUS.RADIUS_20} 0 0 ${RADIUS.RADIUS_20}`,
    transition: "all 0.6s ease-in-out",

    [MQ.M]: {
      position: "absolute",
      top: 0,
    },

    "&.login-form": {
      zIndex: 2,
      left: "0",
      width: "50%",
      height: "100%",
    },

    "&.signin-form": {
      opacity: 0,
      zIndex: 1,
      left: "0",
      top: "unset !important",
      width: "50%",
      height: "100%",
    },
  },

  overlay: {
    background: "url('/assets/images/userLoginRegisterBg.jpg') no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "top center",
    padding: SPACING.SIZE_24,
    zIndex: 6,
    overflow: "hidden",
    transition: "all 0.6s ease-in-out",
    borderRadius: `${RADIUS.RADIUS_20}`,
    width: "100%%",
    height: "auto",

    [MQ.M]: {
      position: "absolute",
      width: "50%",
      height: "100%",
      top: 0,
      left: "50%",
    },
  },
  redirectLink: {
    color: COLORS.PRIMARY.main,
  },
  blurBox: {
    width: "80%",
    borderRadius: RADIUS.RADIUS_20,
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    color: COLORS.GLOBAL.WHITE,
    padding: SPACING.SIZE_08,

    [MQ.M]: {
      padding: SPACING.SIZE_16,
    },

    "& h3": [
      typography.tertiaryHeadline,
      {
        fontWeight: 450,
      },
    ],
    "& h3 span": [
      typography.tertiaryHeadline,
      {
        fontWeight: 450,
      },
    ],
  },
  label: {
    "& .MuiCheckbox-root": {
      color: COLORS.GLOBAL.PRIMARY1,
      fontSize: FONT_SIZES.small,
    },
  },
  stepWrapper: {
    marginBottom: SPACING.SIZE_08,
    "& .MuiStepConnector-root": {
      top: SPACING.SIZE_16,
    },
  },
  stepLabel: {
    color: COLORS.NEUTRAL[600],
    "& svg": {
      width: "20px",
      height: "20px",
    },
    cursor: "pointer",
    "& .MuiStepLabel-iconContainer": {
      padding: `${SPACING.SIZE_04} !important`,
      border: `1px solid ${COLORS.NEUTRAL[600]}`,
      borderRadius: RADIUS.CIRCLE,
      ...generateFlexStyles({
        align: "center",
        justify: "center",
      }),
    },

    "&.active": {
      color: COLORS.GLOBAL.PRIMARY1,

      "& .MuiStepLabel-iconContainer": {
        borderColor: COLORS.GLOBAL.PRIMARY1,
      },
    },
  },
  headingWrapper: {
    "& h2": [
      typography.secondaryHeadline,
      {
        fontWeight: 450,
      },
    ],
    "& h2 span": [
      typography.secondaryHeadline,
      {
        fontWeight: 450,
      },
    ],
  },
  termsAndCondition: {
    textDecoration: "underline",
    "&:hover": {
      fontWeight: FONT_WEIGHT.medium,
      color: COLORS.GLOBAL.BLACK,
    },
  },
};
