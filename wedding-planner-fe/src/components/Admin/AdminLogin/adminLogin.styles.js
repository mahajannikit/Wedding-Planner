import { COLORS } from "@src/lib/constants/colors";
import { calcSpacing, SPACING } from "@src/lib/constants/spacing";
import { FONT_FAMILY } from "@src/lib/constants/typography";

const styles = {
  main: {
    display: "flex",
    flex: "1 1 auto",
  },
  gridContainer: {
    flex: "1 1 auto",
  },
  gridItemLeft: {
    backgroundColor: "background.paper",
    display: "flex",
    flexDirection: "column",
    position: "relative",
  },
  header: {
    left: 0,
    top: 0,
    padding: calcSpacing(4),
    width: "100%",
    "& img": {
      width: "200px",
    },
  },
  gridItemRight: {
    alignItems: "center",
    background: "url('/assets/images/heroImage.jpg') no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "65%",
    color: "white",
    display: "flex",
    justifyContent: "center",
    position: "relative",

    "&::after": {
      content: "''",
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(255,255,255,0.5)",
      // zIndex: 1,
    },

    "& img": {
      maxWidth: "100%",
    },

    "& h3": {
      color: COLORS.GLOBAL.BLACK,
      "& span": {
        fontFamily: FONT_FAMILY.bodoniModa,
        color: COLORS.GLOBAL.PRIMARY1,
      },
    },
    "& h6": {
      color: COLORS.GLOBAL.BLACK,
      fontWeight: "bold",
    },
  },
  loginFormContainer: {
    backgroundColor: "background.paper",
    flex: "1 1 auto",
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
  },
  loginForm: {
    maxWidth: 550,
    padding: `${SPACING.SIZE_24}`,
    width: "100%",
  },
};

export default styles;
