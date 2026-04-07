import { inputLabelClasses } from "@mui/material";
import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";

export const styles = {
  wrapper: {
    height: "400px",
    background: "url('https://source.unsplash.com/random/?wedding') no-repeat",
    backgroundSize: "cover",
  },
  container: {
    height: "100%",
    "& h1": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
  autoComplete: {
    flex: 1,
    width: "80%",
    [MQ.S]: {
      width: "100%",
    },
  },
  textField: {
    "& .MuiInputBase-root": {
      border: `2px solid ${COLORS.GLOBAL.PRIMARY1}`,
      borderRadius: RADIUS.PILL,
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
  },
};
