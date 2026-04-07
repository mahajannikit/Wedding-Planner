import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  queryModalMessageBox: {
    padding: SPACING.SIZE_16,
    background: COLORS.GLOBAL.GRAY_05,
    borderRadius: RADIUS.RADIUS_20,
  },
  modalWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalContainer: {
    position: "relative",
    outline: "none",
    padding: SPACING.SIZE_16,
    backgroundColor: COLORS.GLOBAL.SECONDARY2,
    borderRadius: RADIUS.RADIUS_20,
    width: "80vw",
    height: "80vh",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
    },
  },
  closePreviewModalBtn: {
    position: "absolute",
    background: COLORS.GLOBAL.PRIMARY1,
    color: COLORS.GLOBAL.WHITE,
    top: SPACING.SIZE_24,
    right: SPACING.SIZE_24,
  },
};
