import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { typography } from "@src/lib/constants/typography";

export const styles = {
  categoryName: {
    display: "inline-block",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    "&:hover": {
      textDecoration: "underline",
    },
  },
  heading: [
    typography.secondaryHeadline,
    {
      textAlign: "left",
      fontWeight: 450,

      "& span": [
        typography.secondaryHeadline,
        {
          fontWeight: 450,
        },
      ],
    },
  ],
  bannerWrapper: {
    width: "100%",
    height: "400px",
    // background: COLORS.NEUTRAL[100],
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    position: "relative",

    "& img": {
      width: "100%",
      height: "100%",
      //   objectFit: "contain",
      objectFit: "cover",
    },
    [MQ.S]: {
      height: "600px",
    },
  },
  infoWrapper: {
    backdropFilter: "blur(10px)",
    padding: SPACING.SIZE_08,
    border: `1px solid ${COLORS.GLOBAL.WHITE}`,
    borderRadius: RADIUS.RADIUS_20,

    [MQ.S]: {
      padding: SPACING.SIZE_16,
      position: "absolute",
      bottom: SPACING.SIZE_16,
      left: SPACING.SIZE_16,
    },
  },
  descriptionWrapper: {
    width: "100%",

    "& p": {
      opacity: "0.8",
      textAlign: "left",
    },

    "& h1, & h2, & h3, & h4, & h5, & h6": {
      //   opacity: "0.8",
    },

    "& h2": {
      color: COLORS.GLOBAL.PRIMARY2,
      position: "relative",
      "&::before": {
        content: "''",
        width: "30%",
        height: 5,
        position: "absolute",
        bottom: -5,
        left: 0,
        background: COLORS.GLOBAL.SECONDARY2,
        borderRadius: RADIUS.RADIUS_20,
      },
    },

    "& img": {
      width: "100%",
      height: "300px",
      objectFit: "contain",
      margin: `${SPACING.SIZE_16} 0`,
      borderRadius: RADIUS.RADIUS_20,

      [MQ.S]: {
        height: "500px",
      },
    },
  },
  shareStackWrapper: {
    "& .icon-button": {
      border: `1px solid ${COLORS.PRIMARY.main}`,
    },
    "& svg": {
      width: "30px",
      color: COLORS.GLOBAL.PRIMARY2,
    },
    "& img": {
      width: "30px",
    },
  },
};
