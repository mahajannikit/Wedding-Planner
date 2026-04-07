import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  cardWrapper: {
    width: "100%",
    height: "auto",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",

    [MQ.L]: {
      height: "500px",
    },
  },
  imageGrid: {
    height: "400px",
    [MQ.L]: {
      height: "100%",
    },
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  link: {
    color: COLORS.GLOBAL.PRIMARY2,
    "&:hover": {
      textDecoration: "underline",
    },
  },
  textWrapper: {
    width: "100%",
    wordBreak: "break-word",
    "& h3": [
      typography.tertiaryHeadline,
      {
        fontWeight: 450,
        width: "100%",
      },
    ],
    "& h3 span": [
      typography.tertiaryHeadline,
      {
        fontWeight: 450,
        width: "100%",
      },
    ],
  },
  imageOverlay: {
    position: "relative",
    "&:before": {
      pointerEvents: "none",
      position: "absolute",
      content: "''",
      width: "100%",
      height: "100%",
      background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    },
  },
  infoText: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
    color: COLORS.GLOBAL.WHITE,
    "&:hover": {
      textDecoration: "underline",
    },
  },
};
