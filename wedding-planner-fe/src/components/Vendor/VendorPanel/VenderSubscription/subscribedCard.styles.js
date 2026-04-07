// eslint-disable-next-line no-unused-vars
import { minWidth, width } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const subscribedCardStyles = {
  cardWrapper: {
    minWidth: "300px",
    // maxWidth: 1345,
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_10, // Rounded corners for the card
    boxShadow: `0px 4px 8px ${COLORS.GLOBAL.SHADOW}`,
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "scale(1.05)", // Slight zoom effect on hover
    },
  },

  cardContent: {
    padding: `${SPACING.SIZE_24} ${SPACING.SIZE_16}`,
    textAlign: "center",
    backgroundColor: COLORS.GLOBAL.WHITE,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",

    "& h5": {
      wordBreak: "break-word",
      fontSize: FONT_SIZES.large, // Adjust title font size
      fontWeight: "bold",
      marginBottom: SPACING.SIZE_08,
    },

    "& p": {
      fontSize: FONT_SIZES.xSmall,
      color: COLORS.GLOBAL.GRAY,
      marginBottom: SPACING.SIZE_08,
      lineHeight: 1.5,
    },
  },

  priceWrapper: {
    marginBottom: SPACING.SIZE_16,
    "& span": {
      fontSize: FONT_SIZES.large,
      fontWeight: "bold",
      color: COLORS.GLOBAL.PRIMARY1,
    },
  },

  featuresList: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
    textAlign: "left", // Left align features
    opacity: 0.8,
    "& li": {
      fontSize: FONT_SIZES.small,
      color: COLORS.GLOBAL.DARK_GRAY,
      marginBottom: SPACING.SIZE_08,
      display: "flex",
      alignItems: "center",
    },

    "& li::before": {
      content: '"•"',
      marginRight: SPACING.SIZE_08,
      color: COLORS.GLOBAL.PRIMARY1, // Dot color
    },
  },

  tag: {
    position: "absolute",
    top: 16,
    left: 16,
    zIndex: 2,
    backgroundColor: COLORS.GLOBAL.SUCCESS,
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    borderRadius: RADIUS.RADIUS_20,
    color: COLORS.GLOBAL.WHITE,
    fontSize: FONT_SIZES.xSmall,
  },

  imgWrapper: {
    transition: "transform 0.5s ease",
    "&:hover": {
      transform: "scale(1.1)", // Zoom effect on hover
    },
  },
};
