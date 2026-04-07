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
  albumName: {
    cursor: "pointer",
    "&:hover": {
      textDecoration: "underline",
    },
  },
  activeAlbumName: {
    textDecoration: "underline",
  },
  imageListWrapper: {
    width: "100%",
    paddingTop: SPACING.SIZE_24,

    "&.MuiImageList-root": {
      columnCount: "2 !important",

      [MQ.M]: {
        columnCount: "3 !important",
      },

      [MQ.L]: {
        columnCount: "5 !important",
      },
    },
  },
  imageListItem: {
    borderRadius: RADIUS.RADIUS_20,
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
  },
  descriptionWrapper: {
    width: "100%",

    "& p": {
      opacity: "0.8",
      textAlign: "justify",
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
      height: "500px",
      objectFit: "contain",
      margin: `${SPACING.SIZE_16} 0`,
      borderRadius: RADIUS.RADIUS_20,
    },
  },
  subSectionHeading: [
    typography.heading5,
    { fontWeight: 500, textAlign: "left", [MQ.S]: [typography.heading4, { fontWeight: 500 }] },
  ],
};
