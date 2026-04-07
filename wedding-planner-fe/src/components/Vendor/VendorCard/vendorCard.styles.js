import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  cardWrapper: {
    maxWidth: 345,
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",

    "& p": {
      margin: 0,
    },
  },
  enquiry: {
    display: "flex", // Ensuring it's a flex container
    justifyContent: "space-between", // Distributing the items horizontally
    alignItems: "center", // Centering the items vertically
    padding: SPACING.MD,
    backgroundColor: COLORS.WHITE,
    borderRadius: RADIUS.MD,
  },
  addContext: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: RADIUS.RADIUS_20,

    cursor: "pointer",
  },
  featuredTag: {
    position: "absolute",
    top: 16,
    left: 16,
    zIndex: 2,
    backgroundColor: COLORS.GLOBAL.PRIMARY1,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,
    color: COLORS.GLOBAL.WHITE,
  },
  fadeInBox: {
    position: "absolute",
    bottom: -10,
    left: 0,
    width: "100%",
    height: "50%",
    backgroundImage: "linear-gradient(to top, rgba(0,0,0,1), rgba(255,255,255,0))",
    zIndex: 1,
  },
  whishList: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 2,
    background: COLORS.GLOBAL.SECONDARY2,
    "&:hover": {
      background: COLORS.GLOBAL.SECONDARY2,
    },
    "& svg": {
      fill: COLORS.GLOBAL.PRIMARY1,
    },
  },

  imgWrapper: {
    transition: "transform 0.5s ease",
    "&:hover": {
      transform: "scale(1.1)", // Zoom effect on hover
    },
  },
  cardContent: {
    padding: `${SPACING.SIZE_24} !important`,

    "& h5": {
      width: "100%",
      wordBreak: "break-word",
    },
  },
  locationWrapper: {
    opacity: "0.8",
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
  description: {
    wordBreak: "break-all",

    "& p": {
      display: "inline-block",
    },
  },
};
