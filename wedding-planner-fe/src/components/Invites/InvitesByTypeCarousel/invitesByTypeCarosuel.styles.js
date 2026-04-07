import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  carouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_32,
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          maxWidth: "auto",

          [MQ.S]: {
            maxWidth: 300,
          },
          [MQ.M]: {
            maxWidth: 345,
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
          width: "10px",
          height: "10px",
        },

        ".swiper-pagination-bullet-active": {
          background: COLORS.PRIMARY.main,
        },
      },
    },
  },
  
};
