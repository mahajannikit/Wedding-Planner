import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { SPACING } from "@src/lib/constants/spacing";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  container: {
    position: "relative",
    overflow: "hidden",
  },
  lantern: {
    position: "absolute",
    width: "25px",

    [MQ.M]: {
      width: "30px",
    },
  },
  lantern1: {
    top: "-15%",
    [MQ.M]: {
      top: "-10%",
    },
    left: 0,
  },
  lantern2: {
    top: "-25%",
    [MQ.M]: {
      top: "-20%",
    },
    left: "5%",
  },
  lantern3: {
    top: "-25%",
    [MQ.M]: {
      top: "-20%",
    },
    right: "5%",
  },
  lantern4: {
    top: "-15%",
    [MQ.M]: {
      top: "-10%",
    },
    right: "0%",
  },
  carouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_24,
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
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
  cardWrapper: {
    width: "100%",
    height: "auto",
    position: "relative",
    cursor: "pointer",
  },
  cardFrame: {
    width: "100%",
    height: "210px",
    maskImage: "url('/assets/svg/weddingTaleFrame.svg')",
    maskSize: "contain",
    maskRepeat: "no-repeat",
    maskPosition: "center",
    position: "relative",

    [MQ.M]: {
      height: "300px",
    },
    [MQ.L]: {
      height: "450px",
    },
    // zIndex: 2,
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      position: "relative",
    },

    "&::after": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      background: alpha(COLORS.GLOBAL.BLACK, 0.4),
      top: 0,
    },
  },
  cardTitle: {
    width: "100%",
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",

    "& h2": typography.secondaryHeadline,
    "& h2, & p": {
      color: COLORS.GLOBAL.WHITE,
    },
  },
};
