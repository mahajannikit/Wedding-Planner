import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";

export const styles = {
  adminVendorEditModalWrapper: {
    width: "60vw",
  },
  tabPanel: {
    maxHeight: "50vh",
    overflowY: "scroll",
  },
  aboutMeWrapper: {
    "&.add-review": {
      "& .quill": {
        borderRadius: RADIUS.RADIUS_20,
        border: `1px solid ${COLORS.GLOBAL.GRAY_10}`,
      },
      "& .ql-container": {
        border: "none",
      },
      "& .ql-toolbar": {
        background: COLORS.GLOBAL.GRAY_10,
        borderTopLeftRadius: RADIUS.RADIUS_20,
        borderTopRightRadius: RADIUS.RADIUS_20,
        border: "none",
      },

      "& .quill-container": {
        border: "none",
      },
      "& .ql-editor": {
        minHeight: "100px",
        borderBottomLeftRadius: RADIUS.RADIUS_20,
        borderBottomRightRadius: RADIUS.RADIUS_20,
      },
    },
  },
  aboutMeWrapperDisabled: {
    opacity: 0.5,
  },
};
