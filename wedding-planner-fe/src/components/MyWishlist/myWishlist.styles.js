import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  tabsWrapper: {
    position: "sticky",
    top: 96,
    zIndex: 1100,
    backgroundColor: COLORS.GLOBAL.WHITE,
  },
  tabPanelWrapper: {
    padding: `${SPACING.SIZE_16} 0`,
  },
  vendorCard: {
    maxWidth: "100%",
  },
  paginationWrapper: {
    "& button": {
      minWidth: SPACING.SIZE_48,
      borderRadius: RADIUS.RADIUS_20,
      ...generateFlexStyles({
        align: "center",
        justify: "center",
      }),
    },
  },
  inviteCard: {
    maxWidth: "100%",
  },
};
