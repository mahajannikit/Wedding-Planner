import { alpha } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";

export const styles = {
  wrapper: {
    height: "400px",
    background: "url('https://source.unsplash.com/random/?wedding') no-repeat",
    backgroundSize: "cover",
    position: "relative",

    "&::after": {
      content: "''",
      position: "absolute",
      top: 0,
      width: "100%",
      height: "100%",
      backgroundColor: alpha(COLORS.GLOBAL.BLACK, 0.5),
      zIndex: 1,
    },
  },
  container: {
    position: "relative",
    zIndex: 2,
    height: "100%",
    "& h1": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
  moreSubCatLink: {
    color: COLORS.GLOBAL.WHITE,
  },
};
