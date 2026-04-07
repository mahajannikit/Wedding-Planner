import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  featuredTag: {
    position: "absolute",
    top: 16,
    left: 16,
    zIndex: 2,
    backgroundColor: COLORS.GLOBAL.PRIMARY1,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,
    color: COLORS.GLOBAL.WHITE,
  },
};
