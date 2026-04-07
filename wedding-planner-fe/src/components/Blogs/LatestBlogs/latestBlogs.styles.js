import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  carouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_48,
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          width: 150,

          [MQ.M]: {
            width: 250,
          },
        },
        display: "flex",
      },
      ".swiper-scrollbar": {
        borderRadius: RADIUS.RADIUS_20,
        width: "100%",
        marginLeft: `-${SPACING.SIZE_08}`,
        ".swiper-scrollbar-drag": {
          background: COLORS.GLOBAL.SECONDARY1,
          opacity: 0.5,
        },
      },
    },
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
