import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  wrapper: {
    height: "auto",
    backgroundImage:
      "url('https://images.pexels.com/photos/169196/pexels-photo-169196.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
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

    [MQ.M]: {
      height: "400px",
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
  headingWrapper: {
    "& h1": [
      typography.primaryHeadline,
      {
        fontWeight: 450,
      },
    ],
    "& h1 span": [
      typography.primaryHeadline,
      {
        fontWeight: 450,
      },
    ],
  },
};
