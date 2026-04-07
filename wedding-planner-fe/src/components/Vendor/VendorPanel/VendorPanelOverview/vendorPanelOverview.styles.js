import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  cardContainer: {},
  overviewCardIcon: {
    backgroundColor: COLORS.GLOBAL.SECONDARY2,
    color: COLORS.GLOBAL.PRIMARY1,
  },
  cardWrapper: {
    height: "100%",
    "& .MuiCardHeader-root": {
      padding: `${SPACING.SIZE_32} ${SPACING.SIZE_24}`,
      paddingBottom: 0,
    },
    "& .MuiCardContent-root": {
      display: "flex",
      flexDirection: "column",
      gap: SPACING.SIZE_16,
    },
  },
  lineGraphBtn: {
    alignItems: "center",
    gap: 2,
  },
  tag: {
    height: "auto",
    backgroundColor: COLORS.SUCCESS.main,

    "&.pending": {
      backgroundColor: COLORS.WARNING.main,
    },

    "&.inactive": {
      backgroundColor: COLORS.ERROR.main,
    },
    "& .MuiChip-label": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
};
