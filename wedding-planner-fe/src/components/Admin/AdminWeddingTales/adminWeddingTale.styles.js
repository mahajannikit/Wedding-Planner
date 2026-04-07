import { alpha } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";

export const styles = {
  modalWrapperStyles: {
    width: "60vw",
  },
  cardWrapper: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  imgBox: {
    width: "100px",
    height: "100px",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",
    position: "relative",

    "&::before": {
      position: "absolute",
      content: "''",
      width: "100%",
      height: "100%",
      background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    },
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    "& .deleteImage": {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)",
    },
  },
};
