import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  modalWrapper: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: COLORS.GLOBAL.WHITE,
    borderRadius: RADIUS.RADIUS_20,
    padding: SPACING.SIZE_32,
    display: "flex",
    flexDirection: "column",
    gap: SPACING.SIZE_16,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    width: "90%",
    [MQ.M]: {
      width: "80%",
    },
    [MQ.L]: {
      width: "60%",
    },
  },
  contentWrapper: {
    maxHeight: "80vh",
    overflowY: "auto",
    "&::-webkit-scrollbar-track": {
      borderTopRightRadius: RADIUS.RADIUS_20,
      borderBottomRightRadius: RADIUS.RADIUS_20,
    },
  },
};
