import { alpha } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { generateFlexStyles } from "@src/theme/Global.styles";

export const styles = {
  imageListWrapper: {
    width: "100%",
  },
  imageListItem: {
    borderRadius: RADIUS.RADIUS_20,
    position: "relative",
    overflow: "hidden",
  },
  iconWrapper: {
    position: "absolute",
    width: "100%",
    color: COLORS.GLOBAL.WHITE,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    borderTopLeftRadius: RADIUS.RADIUS_20,
    borderTopRightRadius: RADIUS.RADIUS_20,
  },
  addImageListItem: {
    "& button": {
      width: "100%",
      height: "100%",
      borderRadius: RADIUS.RADIUS_20,
      ...generateFlexStyles({
        direction: "row",
        align: "center",
        justify: "center",
      }),
    },
  },
  uploadButton: {
    background: COLORS.NEUTRAL[100],
    color: COLORS.GLOBAL.PRIMARY1,
    "&:hover": {
      background: COLORS.NEUTRAL[100],
    },
  },
};
