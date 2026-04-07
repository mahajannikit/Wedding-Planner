import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  tabsWrapper: {
    position: "sticky",
    top: 80,
    zIndex: 1100,
    backgroundColor: COLORS.GLOBAL.WHITE,
    [MQ.S]: {
      top: 110,
    },
    [MQ.M]: {
      top: 100,
    },
  },
  tabPanelWrapper: {
    padding: `${SPACING.SIZE_16} 0`,
  },
  vendorProfileCardImgWrapper: {
    width: 150,
    height: 150,
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  tag: {
    height: "auto",
    backgroundColor: COLORS.SUCCESS.main,
    "& .MuiChip-label": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
  tagInactive: {
    backgroundColor: COLORS.ERROR.main,
  },
  tagPending: {
    backgroundColor: COLORS.WARNING.main,
  },
  userReviewCountBar: {
    borderRadius: RADIUS.RADIUS_20,
    height: SPACING.SIZE_08,
    "& .MuiLinearProgress-bar": {
      borderRadius: RADIUS.RADIUS_20,
    },
  },
};
