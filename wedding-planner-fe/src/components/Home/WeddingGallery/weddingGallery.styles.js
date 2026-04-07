import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  wrapper: {
    background: COLORS.GLOBAL.SECONDARY2,
  },
  galleryWrapper: {
    width: "100%",
    minHeight: "400px",
    marginTop: SPACING.SIZE_32,
    "& ul": {
      flex: 1,
      margin: 0,
    },
    "& .MuiImageList-root": {
      columnCount: "2 !important",

      [MQ.S]: {
        columnCount: "3 !important",
      },

      [MQ.M]: {
        columnCount: "4 !important",
      },
    },
  },
  imageItem: {
    overflow: "hidden",
    transition: "transform 0.3s ease-in-out",
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_20,
    width: "100%",
    height: "100%",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
    },

    "&:hover": {
      "& img": {
        transition: "transform .3s ease-in-out",
        transform: "scale(1.1)",
      },
    },
  },
  imageTitle: {
    background: alpha(COLORS.SECONDARY.main, 0.75),
    textAlign: "center",
  },
};
