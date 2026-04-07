import { alpha } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { scaleUpTransition } from "@src/theme/Global.styles";

export const styles = {
  boxWrapper: {
    position: "relative",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    width: "100%",
    height: "100%",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: RADIUS.RADIUS_20,
      ...scaleUpTransition(),
    },
  },
  previewIcon: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "white",
    fontSize: "3rem",
  },
  overlayTextContainer: {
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
  modalWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalContainer: {
    outline: "none",
    padding: SPACING.SIZE_16,
    backgroundColor: COLORS.GLOBAL.SECONDARY2,
    borderRadius: RADIUS.RADIUS_20,
    width: "600px",
    height: "50vh",
  },
};
