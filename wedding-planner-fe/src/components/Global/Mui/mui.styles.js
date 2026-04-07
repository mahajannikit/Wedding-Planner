import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { FONT_FAMILY } from "@src/lib/constants/typography";
import { generateFlexStyles, scaleUpTransition } from "@src/theme/Global.styles";

export const styles = {
  imageOverlayWrapper: {
    position: "relative",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    width: "100%", // Set to your desired width
    height: "100%", // Set to your desired height

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
      ...scaleUpTransition(),
    },
  },
  imageOverlayTextContainer: {
    pointerEvents: "none",
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: alpha(COLORS.GLOBAL.BLACK, 0.5),
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    "& h6": {
      color: COLORS.GLOBAL.WHITE,
      textAlign: "center",
    },
  },
  tabWrapper: {
    borderBottom: `1px solid ${alpha(COLORS.GLOBAL.BLACK, 0.12)}`,
  },
  userAvatarWrapper: {
    position: "relative",
  },
  userAvatar: {
    width: "150px",
    height: "150px",
    backgroundColor: COLORS.PRIMARY.main,
    borderRadius: RADIUS.RADIUS_20,

    "&.imagePreview::before": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      backgroundColor: alpha(COLORS.GLOBAL.WHITE, 0.4),
    },
  },
  userAvatarCircle: {
    borderRadius: RADIUS.CIRCLE,
  },
  userAvatarEditIcon: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
  },
  loadingIcon: {
    position: "absolute",
    top: "40%",
    left: "40%",
    transform: "translate(-50%,-50%)",
  },
  subCatChip: {
    cursor: "pointer",
    textTransform: "capitalize",
    background: COLORS.GLOBAL.SECONDARY2,

    "& .MuiChip-label": {
      color: COLORS.GLOBAL.PRIMARY1,
      fontFamily: FONT_FAMILY.josefinSans,
    },
    "&:hover, &:focus": {
      background: COLORS.GLOBAL.PRIMARY1,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.WHITE,
      },
      "& svg": {
        color: COLORS.GLOBAL.WHITE,
      },
    },
  },
  activeChip: {
    background: COLORS.GLOBAL.PRIMARY1,
    "& .MuiChip-label": {
      color: COLORS.GLOBAL.WHITE,
    },
    "& svg": {
      color: COLORS.GLOBAL.WHITE,
    },
    "&:hover, &:focus": {
      background: COLORS.GLOBAL.PRIMARY1,
      "& .MuiChip-label": {
        color: COLORS.GLOBAL.WHITE,
      },
      "& svg": {
        color: COLORS.GLOBAL.WHITE,
      },
    },
  },
  labelWithValueBoxText: {
    cursor: "pointer",
    "&:hover": {
      textDecoration: "underline",
    },
  },
  tabStyle: {
    ...generateFlexStyles({
      direction: "column",
      justify: "center",
      align:"center"
    }),
    [MQ.M]: {
      ...generateFlexStyles({
        direction: "row",
      }),
    },
  },
};
