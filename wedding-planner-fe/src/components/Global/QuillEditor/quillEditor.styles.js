import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";

export const styles = {
  editor: {
    "& .quill": {
      borderRadius: RADIUS.RADIUS_20,
      border: `1px solid ${COLORS.GLOBAL.GRAY_10}`,
    },
    "& .ql-container": {
      border: "none !important",
    },
    "& .ql-toolbar": {
      background: COLORS.GLOBAL.GRAY_10,
      borderTopLeftRadius: RADIUS.RADIUS_20,
      borderTopRightRadius: RADIUS.RADIUS_20,
      border: "none",
    },

    "& .ql-editor": {
      minHeight: "100px",
      maxHeight: "600px",
      overflowY: "auto",
      transition: "scroll 0.3s",
      borderBottomLeftRadius: RADIUS.RADIUS_20,
      borderBottomRightRadius: RADIUS.RADIUS_20,
    },
  },
};
