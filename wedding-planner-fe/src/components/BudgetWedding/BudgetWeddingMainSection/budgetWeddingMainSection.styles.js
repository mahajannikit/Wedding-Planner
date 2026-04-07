import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  wrapper: {
    marginTop: SPACING.SIZE_32,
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
};
