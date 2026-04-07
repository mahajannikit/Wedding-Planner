import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

const TOP_NAV_HEIGHT = 64;

export const styles = {
  navWrapper: {
    minHeight: TOP_NAV_HEIGHT,
    padding: SPACING.SIZE_24,

    "& .avatar-wrapper": {
      cursor: "pointer",
    },
  },
  tag: {
    background: COLORS.GLOBAL.PRIMARY1,
    padding: `${SPACING.SIZE_02} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,
    textAlign: "center",

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.WHITE,
    },
  },
  listWrapper: {
    maxWidth: 360,
    minWidth: 300,
  },
};
