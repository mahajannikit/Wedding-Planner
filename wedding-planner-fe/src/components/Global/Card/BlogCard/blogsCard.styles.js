import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  cardWrapper: {
    height: "100%",
    borderRadius: RADIUS.RADIUS_20,
    ...generateFlexStyles({
      direction: "column",
    }),
    cursor:"pointer",
    position: "relative",
    "&:hover": {
      boxShadow: "0 26px 58px 0 rgba(0, 0, 0, .22), 0 5px 14px 0 rgba(0, 0, 0, .18)",
    },
  },
  cardWrapperVar2: {
    ...generateFlexStyles({
      direction: "row",
    }),
  },
  cardMedia: {
    minHeight: 250,
    maxHeight: 250,
    height: "auto",
    flex: 1,
    [MQ.S]: {
      minHeight: 300,
      maxHeight: 300,
    },
    [MQ.M]: {
      minHeight: 350,
      maxHeight: 350,
    },
  },
  cardMediaVar2: {
    minHeight: "auto !important",
    width: "auto",
    height: "auto",
    flex: 0.5,

    [MQ.S]: {
      width: 250,
    },
  },
  cardContentWrapper: {
    flex: 1,
  },
  cardContent: {
    padding: SPACING.SIZE_16,

    "& h5": {
      lineHeight: 1.5,
      display: "-webkit-box",
      WebkitLineClamp: "2",
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
      textOverflow: "ellipsis",
      width: "100%",
      height: "auto",
    },
  },
  categoryName: {
    display: "-webkit-box",
    WebkitLineClamp: "1",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    width: "100%",
    height: "auto",

    "&:hover": {
      textDecoration: "underline",
    },
  },
  cardAction: {
    padding: SPACING.SIZE_16,
    paddingTop: 0,
    justifyContent: "space-between",
    "& button": {
      textDecoration: "underline",
    },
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
};
