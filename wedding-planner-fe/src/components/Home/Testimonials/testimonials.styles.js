import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { carouselNavBtn, generateFlexStyles, scaleUpTransition } from "@src/theme/Global.styles";

const customNavStyles = {
  width: 50,
  height: 50,
  border: `1px solid ${COLORS.GLOBAL.SECONDARY2}`,
  top: "unset",
  bottom: 0,

  "& .inner-circle": {
    width: 40,
    height: 40,
    border: `1px solid ${COLORS.GLOBAL.SECONDARY2}`,
    borderRadius: RADIUS.CIRCLE,
    ...generateFlexStyles({
      align: "center",
      justify: "center",
    }),

    "& svg": {
      "& path": {
        fill: COLORS.GLOBAL.SECONDARY2,
      },
    },
  },
};

export const styles = {
  wrapper: {
    background: COLORS.PRIMARY.main,
    // paddingBottom: 0,
  },
  carouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_80,
      ".swiper-button-next": {
        "::after": {
          display: "none",
        },
        display: "none",
        zIndex: 10,
        ...carouselNavBtn("next", COLORS.GLOBAL.WHITE, {
          ...customNavStyles,
          right: "30%",
          transform: "unset",
          [MQ.M]: {
            right: "40%",
          },
        }),
      },
      ".swiper-button-prev": {
        "::after": {
          display: "none",
        },
        display: "none",
        zIndex: 10,
        ...carouselNavBtn("prev", COLORS.GLOBAL.WHITE, {
          ...customNavStyles,
          left: "30%",
          [MQ.M]: {
            left: "40%",
          },
          transform: "scaleX(-1)",
        }),
      },
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          width: "100%",
          display: "flex",
          justifyContent: "center",
        },
        display: "flex",
      },
    },
  },
  cardWrapper: {
    maxWidth: "100%",
    textAlign: "left",
    alignItems: "flex-start",

    [MQ.L]: {
      maxWidth: "70%",
      textAlign: "center",
      alignItems: "center",
    },
  },
  reviewMsg: {
    color: COLORS.GLOBAL.SECONDARY2,
    fontWeight: 300,
  },
  authorName: {
    fontWeight: 300,
    color: COLORS.GLOBAL.SECONDARY2,
    letterSpacing: SPACING.SIZE_02,
  },
  igImageContainer: {
    width: "100%",
    background: COLORS.GLOBAL.SECONDARY2,
    marginTop: SPACING.SIZE_32,
    padding: `${SPACING.SIZE_08} 0 ${SPACING.SIZE_32}`,
    borderRadius: `${RADIUS.RADIUS_20} ${RADIUS.RADIUS_20} 0 0`,
    "& h4": {
      color: COLORS.PRIMARY.main,
    },
  },
  igImageCarouselWrapper: {
    marginTop: SPACING.SIZE_16,
    padding: `0 ${SPACING.SIZE_16}`,
    width: "100%",

    ".ig-image-carousel-container": {
      paddingBottom: SPACING.SIZE_24,
      ".swiper-wrapper": {
        ".ig-image-carousel-item": {
          height: "auto",
          width: 250,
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
  igImageCard: {
    display: "inline-block",
    width: 250,
    height: 200,
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
      ...scaleUpTransition(),
    },
  },
};
