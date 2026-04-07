import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  wrapper: {},
  cardSection: {
    paddingTop: SPACING.SIZE_32,
  },
  cardWrapper: {
    flex: 1,
    height: "400px",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    cursor: "pointer",
    position: "relative",
    zIndex: 1,
    "&:hover": {
      boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
    },

    "& .bg-image": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
      transition: "transform .3s ease-in-out",
      "&:hover": {
        transition: "transform .3s ease-in-out",
        transform: "scale(1.05)",
      },
    },
  },
  contentWrapper: {
    width: "100%",
    height: "100%",
    position: "absolute",
    textAlign: "center ",
    background: "url(/assets/svg/budgetWeddingCardOverlay.svg) no-repeat",
    backgroundSize: "contain",
    backgroundPosition: "center",
    pointerEvents: "none",
    zIndex: 0,
  },
  customBudgetCard: {
    background: COLORS.SECONDARY.main,
    position: "relative",
    "&::before": {
      content: "''",
      position: "absolute",
      background: "url('/assets/svg/circleIllustration.svg') no-repeat",
      backgroundSize: "contain",
      backgroundPosition: "170px 303px",
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      zIndex: -10,
    },
    "&::after": {
      content: "''",
      position: "absolute",
      background: "url('/assets/svg/circleIllustration.svg') no-repeat",
      backgroundSize: "contain",
      backgroundPosition: "-170px -160px",
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      zIndex: -10,
    },

    "& p": {
      zIndex: 2,
    },
  },
  budgetBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    "& .customBudget ": {
      padding: "10px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    "& .customBudget .text": {
      lineHeight: "50px",
    },
    "& .customBudget .serviceButton": {
      background: COLORS.PRIMARY.main,
      marginTop: "20px",
    },
  },
  imageContainer: {
    width: "255px",
    height: "400px",
    display: "flex",
    alignItems: "center",
    transition: "transform .5s ease",
    borderRadius: "12px",
    "&:hover": {
      cursor: "pointer",
      transform: "scale(1.05)",
      boxShadow:
        "rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px",
    },
  },

  imageOverLay: {
    width: "255px",
    height: "280px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    backgroundImage: "url(/assets/new/image/budget-bg-text.svg)",
    "& .textContainer": {
      position: "relative",
      bottom: "1%",
      left: "3%",
      gap: "5px",
      justifyContent: "center",
      alignItems: "center",
    },
    "& .text": {
      color: COLORS.PRIMARY.contrastText,
    },
    "& .text:nth-child(3)": {
      color: COLORS.PRIMARY.contrastText,
      textAlign: "center",
      padding: "0px 21px",
    },
  },
};
