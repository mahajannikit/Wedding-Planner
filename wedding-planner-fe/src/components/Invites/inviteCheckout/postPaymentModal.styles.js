import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  modalWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalContainer: {
    position: "relative",
    outline: "none",
    padding: SPACING.SIZE_24,
    backgroundColor: COLORS.GLOBAL.WHITE,
    borderRadius: RADIUS.RADIUS_20,
    width: "80vw",
    height: "auto",
    [MQ.M]: {
      width: "40vw",
      height: "auto",
    },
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
  successImage: {
    width: 100,
    height: 100,
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "contain",
    },
  },
  orderSummaryWrapper: {
    background: COLORS.GLOBAL.SECONDARY2,
    width: "100%",
    padding: SPACING.SIZE_16,
    borderRadius: RADIUS.RADIUS_20,
  },
  labelBox: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
};
