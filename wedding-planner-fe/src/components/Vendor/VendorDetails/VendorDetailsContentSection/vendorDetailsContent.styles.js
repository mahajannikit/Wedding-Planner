import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles, scaleUpTransition } from "@src/theme/Global.styles";

export const styles = {
  contentItemWrapper: {
    padding: `${SPACING.SIZE_24} 0`,
  },
  gridItem: {
    "@media (min-width: 768px)": {
      "&:nth-child(4n + 1)": { paddingLeft: "0" },
    },
    "@media (min-width: 576px) and (max-width: 767.98px)": {
      "&:nth-child(3n + 1)": { paddingLeft: "0" },
    },
    "@media (max-width: 575.98px)": {
      "&:nth-child(odd)": { paddingLeft: "0" },
    },
  },
  tabsWrapper: {
    position: "sticky",
    top: "65px",
    zIndex: 1100,
    backgroundColor: COLORS.GLOBAL.WHITE,

    [MQ.S]: {
      top: "78px",
    },
  },
  divider: {
    margin: `${SPACING.SIZE_08} 0`,
  },
  vendorDetailsGalleryButton: {
    padding: `0 ${SPACING.SIZE_16} 0 0`,
  },
  imageGridItem: {
    width: "100%",
    height: 200,
    cursor: "pointer",
    borderRadius: RADIUS.RADIUS_20,
    boxSizing: "border-box",
    overflow: "hidden",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
      ...scaleUpTransition(),
    },
  },
  albumGridItem: {
    height: 200,
  },
  viewMoreItem: {
    height: 200,
    ...generateFlexStyles({ align: "center", justify: "center" }),

    "& button": {
      width: "100%",
      height: "100%",
      borderRadius: RADIUS.RADIUS_20,
      background: COLORS.GLOBAL.SECONDARY1,

      "&:focus": {
        background: COLORS.GLOBAL.SECONDARY2,
      },
    },
  },
  styledTag: {
    position: "absolute",
    right: SPACING.SIZE_16,
    bottom: SPACING.SIZE_16,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),

    "& svg": {
      width: 14,
    },
  },
  serviceItemWrapper: {
    "& h5": {
      color: COLORS.GLOBAL.PRIMARY1,
    },
  },
  questionItemWrapper: {
    "@media (min-width: 768px)": {
      "&:nth-child(4n + 1)": { paddingLeft: "0" },
    },
    "@media (min-width: 576px) and (max-width: 767.98px)": {
      "&:nth-child(3n + 1)": { paddingLeft: "0" },
    },
    "@media (max-width: 575.98px)": {
      "&:nth-child(odd)": { paddingLeft: "0" },
    },
    "& h5": {
      color: COLORS.GLOBAL.PRIMARY1,
      fontWeight: 400,
    },
  },
};
