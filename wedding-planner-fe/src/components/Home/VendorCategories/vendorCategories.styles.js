import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  wrapper: {
    width: "100%",
    // background: COLORS.SECONDARY.contrastText,
  },
  carouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_24,
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          width: 200,
          [MQ.S]: {
            width: 250,
            marginLeft: 0,
          },
        },
        display: "flex",
      },
      ".swiper-pagination": {
        bottom: 0,

        ".swiper-pagination-bullet": {
          background: "transparent",
          border: `1px solid ${COLORS.PRIMARY.main}`,
          opacity: 1,
          width: "8px",
          height: "8px",
        },

        ".swiper-pagination-bullet-active": {
          background: COLORS.PRIMARY.main,
        },
      },
    },
  },
};
