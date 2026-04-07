import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";
import { carouselNavBtn } from "@src/theme/Global.styles";

export const styles = {
  cardWrapper: {
    height: "100%",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
  },
  carouselWrapper: {
    height: "100%",
    padding: SPACING.SIZE_16,
    display: "flex",
    flexDirection: "column",
    rowGap: SPACING.SIZE_16,
    background: COLORS.NEUTRAL[50],

    ".carousel-container": {
      width: "100%",
      height: "80vh",
      ".swiper-button-next": {
        "::after": {
          display: "none",
        },
        display: "none",
        zIndex: 10,

        ...carouselNavBtn("next", COLORS.GLOBAL.WHITE, {
          border: "none",
        }),
      },
      ".swiper-button-prev": {
        "::after": {
          display: "none",
        },
        display: "none",
        zIndex: 10,
        ...carouselNavBtn("prev", COLORS.GLOBAL.WHITE, {
          border: "none",
          transform: "translateY(-50%)",
        }),
      },
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          width: "100%",
          borderRadius: RADIUS.RADIUS_20,
        },
        display: "flex",
      },
    },
  },
  imageWrapper: {
    width: "100%",
    height: "100%",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      borderRadius: RADIUS.RADIUS_20,
    },
  },
  contentWrapper: {
    position: "relative",
  },
  whishList: {
    background: COLORS.GLOBAL.SECONDARY2,
    "&:hover": {
      background: COLORS.GLOBAL.SECONDARY2,
    },
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  tag: {
    cursor: "pointer",
    background: COLORS.GLOBAL.SECONDARY2,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.PRIMARY1,
    },

    "&:hover": {
      transform: "scale(1.1)",

      "& p": {
        textDecoration: "underline",
      },
    },
  },
  divider: {
    marginTop: SPACING.SIZE_16,
  },
};
