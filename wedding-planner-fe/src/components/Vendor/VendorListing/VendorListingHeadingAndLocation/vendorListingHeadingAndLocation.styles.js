import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  cityImage: {
    boxSizing: "border-box",
    "& p": {
      zIndex: 1,
      color: COLORS.GLOBAL.PRIMARY1,
      textAlign: "center",
    },
    "&:hover": {
      "& p": {
        color: COLORS.GLOBAL.PRIMARY2,
      },
    },
  },
  cityImageContainer: {
    position: "relative",
    padding: SPACING.SIZE_24,
    paddingLeft: 0,
    paddingRight: 0,
    cursor: "pointer",
    width: "100px",
    boxSizing: "border-box",

    "&:hover": {
      "& img": {
        border: "2px solid",
        borderColor: COLORS.GLOBAL.PRIMARY1,
      },
      "& p": {
        textDecoration: "underline",
      },
    },

    "& p": {
      zIndex: 1,
      color: COLORS.GLOBAL.PRIMARY1,
      textAlign: "center",
    },
  },
  cityImageWrapper: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    objectFit: "cover",
    backgroundColor: "white",
    zIndex: 1,
  },
  locationPin: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 12,
  },
  onlyText: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    backgroundColor: COLORS.GLOBAL.PRIMARY1,
    zIndex: 1,

    "& p": {
      color: `${COLORS.GLOBAL.SECONDARY2} !important`,
    },
  },
};
