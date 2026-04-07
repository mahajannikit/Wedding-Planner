import { alpha, inputLabelClasses } from "@mui/material";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { typography } from "@src/lib/constants/typography";

const styles = {
  wrapper: {
    width: "100%",
    height: "100%",
    position: "relative",
    "& .container": {
      height: "100%",
    },
    [MQ.M]: {
      height: "calc(100vh - 8vh)",
    },
  },
  heroWrapper: {
    width: "100%",
    height: "100%",
    padding: `${SPACING.SIZE_48} 0`,
    [MQ.M]: {
      gap: SPACING.SIZE_80,
      padding: 0,
    },
  },
  frameWrapper: {
    width: "40%",
    height: "100%",
    position: "relative",
    "&::before": {
      content: "''",
      position: "absolute",
      top: 0,
      left: "-50%",
      width: "100%",
      height: "100%",
      background: "url('/assets/images/heroImage.jpg') no-repeat",
      backgroundSize: "cover",
      backgroundPosition: "56%",
    },
    "&::after": {
      content: "''",
      position: "absolute",
      top: 0,
      left: "-50%",
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(255,255,255,0.5)",
    },
  },
  mobileFrameWrapper: {
    width: "100%",
    height: "400px",
  },
  frame: {
    height: "100%",
    maskImage: "url('/assets/svg/borderFrame.svg')",
    maskSize: "contain",
    maskRepeat: "no-repeat",
    maskPosition: "center",
    position: "relative",
    zIndex: 2,
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      position: "relative",
    },
  },
  contentWrapper: {
    width: "100%",
    "& p": {
      textAlign: "left",
      marginTop: SPACING.SIZE_16,
    },

    "& h1": [typography.primaryHeadline],
    "& h1 span": [typography.primaryHeadline],

    [MQ.M]: {
      width: "50%",
    },
  },
  inputWrapper: {
    border: `1px solid ${COLORS.LIGHT.GRAY}`,
    borderRadius: RADIUS.PILL,
    padding: `${SPACING.SIZE_08}`,
    marginTop: SPACING.SIZE_32,
  },
  searchIcon: {
    height: "20px",
    width: "20px",
    color: COLORS.GLOBAL.BLACK,
  },
  divider: {
    border: `1px solid ${COLORS.LIGHT.GRAY}`,
    height: "80%",
    margin: `0 ${SPACING.SIZE_08}`,
  },
  textField: {
    flex: 1,
    "& input": {
      padding: 0,
      lineHeight: 0,
      textTransform:"capitalize"
    },

    "& .placeholder-menu-item": {
      color: COLORS.NEUTRAL["500"],
      fontWeight: 500,
    },

    "& .MuiInput-root": {
      paddingRight: "0 !important",
    },
  },
  forwardIconWrapper: {
    cursor: "pointer",
    height: "30px",
    width: "30px",
    borderRadius: "50%",
    border: `3px solid ${COLORS.GLOBAL.PRIMARY1}`,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.SIZE_02,
    transition: "0.3s transform ease-in-out",

    "&:hover": {
      opacity: 0.8,
      transition: "0.3s transform ease-in-out",
      transform: "scale(1.1)",
    },
  },
  forwardIcon: {
    background: COLORS.GLOBAL.PRIMARY1,
    borderRadius: "50%",
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  downIllustration: {
    width: "100%",
    marginTop: SPACING.SIZE_32,
  },
  autoComplete: {
    flex: 1,
    // width: "80%",
    [MQ.S]: {
      width: "100%",
    },
  },
  autoCompleteTextField: {
    "& .MuiInputBase-root": {
      background: `${alpha(COLORS.GLOBAL.WHITE, 0.9)} !important`,
      "&:focus,&:hover": {
        background: alpha(COLORS.GLOBAL.WHITE, 0.9),
      },
    },
    "& .MuiFormLabel-root": {
      color: alpha(COLORS.GLOBAL.BLACK, 0.8),

      [`&.${inputLabelClasses.filled}`]: {
        transform: "translate(30px, 18px) scale(1)",
      },
      [`&.${inputLabelClasses.shrink}`]: {
        [`&.${inputLabelClasses.filled}`]: {
          transform: "translate(30px, 6px) scale(0.85)",
        },
      },
    },
    " & .MuiAutocomplete-inputRoot":{
      padding:`${SPACING.SIZE_08} !important`
    }
  },
};

export default styles;
