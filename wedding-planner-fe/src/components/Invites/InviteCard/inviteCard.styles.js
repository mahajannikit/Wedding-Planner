import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { FONT_SIZES } from "@src/lib/constants/typography";

export const styles = {
  cardWrapper: {
    maxWidth: "auto",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",

    "& p": {
      margin: 0,
    },

    [MQ.S]: {
      maxWidth: 300,
    },

    [MQ.M]: {
      maxWidth: 345,
    },
  },
  imgWrapper: {
    height: "300px",
    transition: "transform 0.5s ease",
    "&:hover": {
      transform: "scale(1.1)", // Zoom effect on hover
    },
    [MQ.M]: {
      height: "400px",
    },  
    objectFit: "contain",
    backgroundColor:"#eee"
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
  photoIcon: {
    padding: `${SPACING.SIZE_04} ${SPACING.SIZE_08}`,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    color: COLORS.GLOBAL.WHITE,
    position: "absolute",
    bottom: SPACING.SIZE_16,
    right: SPACING.SIZE_16,
    borderRadius: RADIUS.RADIUS_20,
  },
  cardContent: {
    padding: SPACING.SIZE_16,
    "& h5": {
      maxWidth: "100%", // Adjust this width as needed
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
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
};
