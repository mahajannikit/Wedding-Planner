import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  headingWrapper: {
    "& h3": [
      typography.tertiaryHeadline,
      {
        textAlign: "left",
        fontWeight: 450,
      },
    ],
    "& h3 span": [
      typography.tertiaryHeadline,
      {
        fontWeight: 450,
      },
    ],
  },
  imageListWrapper: {
    width: "100%",
    "&.MuiImageList-root": {
      columnCount: "2 !important",

      [MQ.M]: {
        columnCount: "3 !important",
      },

      [MQ.L]: {
        columnCount: "5 !important",
      },
    },
  },
  imageListItem: {
    borderRadius: RADIUS.RADIUS_20,
    position: "relative !important",
    overflow: "hidden",
    cursor: "pointer",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  iconWrapper: {
    position: "absolute",
    top: 0,
    width: "100%",
    color: COLORS.GLOBAL.WHITE,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    borderTopLeftRadius: RADIUS.RADIUS_20,
    borderTopRightRadius: RADIUS.RADIUS_20,
  },
  styledTag: {
    position: "absolute",
    right: SPACING.SIZE_16,
    bottom: SPACING.SIZE_16,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),

    "& svg": {
      width: 14,
    },
  },
};
