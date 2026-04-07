import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  scrollbarWrapper: {
    height: "100%",
    "& .simplebar-content": {
      height: "100%",
    },
    "& .simplebar-scrollbar:before": {
      background: "neutral.400",
    },
  },
  logoWrapper: {
    padding: `${SPACING.SIZE_16} ${SPACING.SIZE_32}`,

    "& a": {
      width: "100%",
      height: "100%",
    },

    "& img": {
      width: "100%",
      height: "60px",
      objectFit: "cover",
    },
  },
  listItemWrapper: {
    flexGrow: 1,
    padding: `${SPACING.SIZE_32} ${SPACING.SIZE_16}`,
    ...generateFlexStyles({
      direction: "column",
      justify: "space-between",
    }),
  },
  listItemWrapperUl: {
    padding: 0,
    margin: 0,
    listStyle: "none",
    rowGap: SPACING.SIZE_16,
  },
  subListItemWrapper: {
    rowGap: 0,
    marginTop: `-${SPACING.SIZE_04} !important`,
    marginLeft: `${SPACING.SIZE_16} !important`,
  },
  listItem: {
    alignItems: "center",
    borderRadius: SPACING.SIZE_16,
    display: "flex",
    justifyContent: "flex-start",
    padding: `${SPACING.SIZE_08} ${SPACING.SIZE_16}`,
    textAlign: "left",
    width: "100%",

    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.04)",
    },
  },
  listItemActive: {
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  listItemIcon: {
    alignItems: "center",
    color: "neutral.400",
    display: "inline-flex",
    justifyContent: "center",
    marginRight: SPACING.SIZE_24,
  },
  listItemIconActive: {
    color: COLORS.GLOBAL.WHITE,
  },
  listItemText: {
    color: COLORS.NEUTRAL[400],
    flexGrow: 1,
    whiteSpace: "nowrap",
  },
  listItemTextActive: {
    color: COLORS.GLOBAL.WHITE,
  },
  listItemDisabled: {
    color: COLORS.NEUTRAL[500],
  },
  downUpIcon: {
    marginRight: 0,
  },
};
