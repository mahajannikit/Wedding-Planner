import { keyframes } from "@emotion/react";
import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES, FONT_WEIGHT, typography } from "@src/lib/constants/typography";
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
  container: {
    minHeight: "calc(100vh - 176px)",
    height: "100%",
    padding: "0 !important",
    position: "relative",

    "&.active .overlay": {
      transform: "translateX(100%)",
    },
    "&.active .login-form": {
      borderRadius: `0 ${RADIUS.RADIUS_20} ${RADIUS.RADIUS_20} 0`,
      transform: "translateX(-100%)",
    },
    "&.active .signin-form": {
      borderRadius: `0 ${RADIUS.RADIUS_20} ${RADIUS.RADIUS_20} 0`,
      transform: "translateX(-100%)",
      opacity: 1,
      zIndex: 5,
      animation: `${move} 0.6s linear`,
    },
  },
  mobileContainer: {
    height: "100%",
    borderRadius: RADIUS.RADIUS_20,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  mobileWrapper: {
    padding: SPACING.SIZE_16,
    [MQ.S]: {
      padding: SPACING.SIZE_24,
    },
  },
  contentWrapper: {
    width: "50%",
    height: "100%",
    padding: SPACING.SIZE_24,
    paddingBottom: 0,
    position: "absolute",
    top: 0,
    left: 0,
    overflow: "hidden",
    transition: "all 0.6s ease-in-out",
  },
  formWrapper: {
    height: "100%",
    padding: SPACING.SIZE_24,
    borderRadius: RADIUS.RADIUS_20,
    background: "url('/assets/images/vendorLoginRegisterBg.jpg') no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "top center",
    transition: "all 0.6s ease-in-out",
    [MQ.M]: {
      width: "50%",
      position: "absolute",
      top: 0,
      "&.login-form": { right: "0", width: "50%", zIndex: 2 },

      "&.signin-form": { right: "0", width: "50%", opacity: 0, zIndex: 1 },
    },
  },
  formContainer: {
    minWidth: "80%",
    padding: SPACING.SIZE_16,
    borderRadius: RADIUS.RADIUS_20,
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(20px)",
    color: COLORS.GLOBAL.WHITE,
  },
  textField: {
    "& .MuiFormLabel-root": {
      color: alpha(COLORS.GLOBAL.WHITE, 0.8),
    },
    "& .MuiIconButton-root svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  label: {
    "& .MuiCheckbox-root": {
      color: COLORS.GLOBAL.PRIMARY1,
      fontSize: FONT_SIZES.small,
    },
  },
  redirectLink: {
    color: COLORS.PRIMARY.main,
  },
  stepWrapper: {
    marginBottom: SPACING.SIZE_08,
    "& .MuiStepConnector-root": {
      top: SPACING.SIZE_16,
    },
  },
  stepLabel: {
    color: COLORS.NEUTRAL[300],
    cursor: "pointer",

    "& svg": {
      width: "20px",
      height: "20px",
    },
    "& .MuiStepLabel-iconContainer": {
      padding: `${SPACING.SIZE_04} !important`,
      border: `1px solid ${COLORS.NEUTRAL[300]}`,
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
  aboutUsWrapper: {
    flex: 0.6,
    borderRadius: RADIUS.RADIUS_20,
    padding: SPACING.SIZE_16,
    background: "url('/assets/images/wedding-success.jpg') no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "bottom center",
    position: "relative",

    "& p": {
      color: COLORS.GLOBAL.WHITE,
      zIndex: 1,
    },
    "&::after": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      background: alpha(COLORS.GLOBAL.BLACK, 0.5),
      borderRadius: RADIUS.RADIUS_20,
    },
  },
  termsAndCondition: {
    textDecoration: "underline",
    "&:hover": {
      fontWeight:FONT_WEIGHT.medium,
      color:COLORS.GLOBAL.BLACK
    },
  },
};
