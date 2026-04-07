import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  carouselWrapper: {
    // ".carousel-container": {
    //   paddingBottom: SPACING.SIZE_48,
    //   ".swiper-wrapper": {
    //     ".carousel-item": {
    //       height: "auto",
    //       width: "auto",
    //     },
    //     display: "flex",
    //   },
    //   ".swiper-scrollbar": {
    //     borderRadius: RADIUS.RADIUS_20,
    //     width: "100%",
    //     marginLeft: `-${SPACING.SIZE_08}`,
    //     ".swiper-scrollbar-drag": {
    //       background: COLORS.GLOBAL.SECONDARY1,
    //       opacity: 0.5,
    //     },
    //   },
    // },
    display: "flex",
    justifyContent: "center",
    padding:`${SPACING.SIZE_16} 0px`,
    gap: SPACING.SIZE_08,
    flexWrap: "wrap",
  },
  tagsChip: {
    width: "auto",
    // margin:"0px 5px",
    "&:hover": {
      background: COLORS.GLOBAL.SECONDARY2,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.PRIMARY1,
      },
      boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      transition: "transform 0.3s ease",
      transform: "scale(1.1)",
    },
    "&:focus": {
      background: COLORS.GLOBAL.SECONDARY2,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.PRIMARY1,
      },
    },
  },
  activeTagChip: {
    "&:hover": {
      background: COLORS.GLOBAL.PRIMARY1,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.WHITE,
      },
      "& svg": {
        color: COLORS.GLOBAL.WHITE,
      },
      boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      transition: "transform 0.3s ease",
      transform: "scale(1.1)",
    },
    "&:focus": {
      background: COLORS.GLOBAL.PRIMARY1,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.WHITE,
      },
      "& svg": {
        color: COLORS.GLOBAL.WHITE,
      },
    },
  },
  tagLoading: {
    borderRadius: RADIUS.RADIUS_20,
  },
};
