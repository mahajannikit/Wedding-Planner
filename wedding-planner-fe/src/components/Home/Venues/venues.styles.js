import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { alpha } from "@mui/material/styles";
import { scaleUpTransition } from "@src/theme/Global.styles";
import { MQ } from "@src/lib/constants/breakpoints";

export const styles = {
  container: {
    position: "relative",
  },
  featherBackdrop: {
    position: "absolute",
    top: "-14%",
    width: "80%",
    right: 0,
    [MQ.S]: {
      top: "-20%",
      width: "60%",
    },
    [MQ.M]: {
      top: "-20%",
      width: "40%",
    },
  },
  venuesCarouselWrapper: {
    marginTop: SPACING.SIZE_32,
    ".carousel-container": {
      paddingBottom: SPACING.SIZE_24,
      ".swiper-wrapper": {
        ".carousel-item": {
          height: "auto",
          width: 300,
          ".swiper-slide-shadow-coverflow": {
            background: "none",
          },
        },

        ".swiper-slide-active .venue-title": {
          background: alpha(COLORS.PRIMARY.main, 0.5),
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
  venueCardWrapper: {
    width: 300,
    height: 500,
    position: "relative",
    cursor: "pointer",
  },
  venueFrame: {
    height: "100%",
    maskImage: "url('/assets/svg/venueFrame.svg')",
    maskSize: "cover",
    maskRepeat: "no-repeat",
    maskPosition: "center",
    position: "relative",
    overflow: "hidden",
    // zIndex: 2,
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      position: "relative",
      ...scaleUpTransition(),
    },
  },
  venueTitle: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    background: alpha(COLORS.SECONDARY.main, 0.75),
    color: COLORS.GLOBAL.WHITE,
    textAlign: "center",
    padding: `${SPACING.SIZE_08} 0`,
    borderTopLeftRadius: RADIUS.RADIUS_20,
    borderTopRightRadius: RADIUS.RADIUS_20,
  },
};
