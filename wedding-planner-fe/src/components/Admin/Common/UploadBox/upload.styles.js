import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_FAMILY } from "@src/lib/constants/typography";

export const styles = {
  boxWrapper: {
    width: "100%",
    padding: SPACING.SIZE_16,
    border: `2px dashed ${COLORS.GLOBAL.GRAY_10}`,
    background: COLORS.NEUTRAL[100],
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_20,
    position: "relative",
    overflow: "hidden",
  },
  text: {
    wordBreak: "break-word",
  },
  circleBoxWrapper: {
    position: "relative",
    display: "inline-flex",
    width: 120,
    height: 120,
    borderRadius: "50%",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    background: COLORS.NEUTRAL[100],
    cursor: "pointer",
    border: `2px dashed ${COLORS.GLOBAL.GRAY_10}`,

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  tooltip: {
    fontFamily: FONT_FAMILY.josefinSans,
  },
};
