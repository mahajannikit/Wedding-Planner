import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";
import { carouselNavBtn } from "@src/theme/Global.styles";

export const styles = {
  cardWrapper: {
    height: "auto",
    borderRadius: RADIUS.RADIUS_20,

    [MQ.M]: {
      height: "400px",
    },
  },
  carouselWrapper: {
    ".carousel-container": {
      height: "100%",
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
      ".swiper-pagination": {
        bottom: 0,

        ".swiper-pagination-bullet": {
          background: alpha(COLORS.GLOBAL.WHITE, 0.6),
          opacity: 1,
          width: "10px",
          height: "10px",
        },

        ".swiper-pagination-bullet-active": {
          background: COLORS.GLOBAL.SECONDARY2,
        },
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
      objectFit: "cover",
      borderRadius: `${RADIUS.RADIUS_20} 0 0 ${RADIUS.RADIUS_20}`,
    },
  },
  contentWrapper: {
    position: "relative",
  },
  featuredTag: {
    top: SPACING.SIZE_32,
    left: SPACING.SIZE_32,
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
  shareIcon: {
    border: `1px solid ${COLORS.GLOBAL.PRIMARY1}`,
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },
  tag: {
    background: COLORS.GLOBAL.SECONDARY2,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.PRIMARY1,
    },
  },
  priceWrapper: {
    "& span": {
      fontSize: FONT_SIZES.xSmall,
    },
  },
};
