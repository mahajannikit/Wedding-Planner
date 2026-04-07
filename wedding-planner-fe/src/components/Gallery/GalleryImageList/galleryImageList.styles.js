import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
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
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_20,
    position: "relative",
    overflow: "hidden",
  },
  videoIcon: {
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    color: COLORS.GLOBAL.WHITE,
    position: "absolute",
    top: SPACING.SIZE_16,
    right: SPACING.SIZE_16,
    borderRadius: RADIUS.RADIUS_20,
  },
};
