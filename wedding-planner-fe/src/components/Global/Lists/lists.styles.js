import { COLORS } from "@src/lib/constants/colors";

export const styles = {
  wrapper: {
    flex: 1,
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  listHeading: {
    "& p": {
      color: COLORS.PRIMARY.main,
    },
    "& a": {
      textDecoration: "none",
      color: COLORS.PRIMARY.main,
      textTransform: "capitalize",

      "&:hover": {
        color: COLORS.GLOBAL.PRIMARY2,
      },
    },
  },
  listLinks: {
    "& a": {
      textDecoration: "none",
      color: COLORS.GLOBAL.BLACK,
      opacity: 0.6,
      textTransform: "capitalize",

      "&:hover": {
        opacity: 1,
      },
    },
  },
};
