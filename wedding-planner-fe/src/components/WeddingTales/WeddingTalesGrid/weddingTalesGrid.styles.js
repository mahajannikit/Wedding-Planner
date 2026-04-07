import { MQ } from "@src/lib/constants/breakpoints";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  gridCardWrapper: {
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    cursor: "pointer",
    position: "relative",
  },
  image: {
    height: "400px",
    [MQ.S]: {
      height: "300px",
    },
  },
  infoBox: {
    position: "static",
    maxWidth: "100%",
  },
  paginationWrapper: {
    "& button": {
      minWidth: SPACING.SIZE_48,
      borderRadius: RADIUS.RADIUS_20,
      ...generateFlexStyles({ align: "center", justify: "center" }),
    },
  },
};
