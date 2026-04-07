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
    outline: "none",
    padding: SPACING.SIZE_24,
    borderRadius: RADIUS.RADIUS_20,
    width: "100%",
    height: "100vh",
    position: "relative",

    "& .image-gallery": {
      height: "100%",
      "& .image-gallery-content": {
        height: "100%",

        "& .image-gallery-slide-wrapper": {
          height: "80%",

          "& .image-gallery-swipe": {
            height: "100%",

            "& .image-gallery-slides": {
              height: "100%",

              "& .image-gallery-slide": {
                height: "100%",
                display: "flex !important",
                alignItem: "center",
                justifyContent: "center",
              },
            },
          },
        },
      },
    },
  },
  closePreviewModalBtn: {
    position: "absolute",
    background: COLORS.GLOBAL.PRIMARY1,
    color: COLORS.GLOBAL.WHITE,
    bottom: SPACING.SIZE_24,
    left: "50%",
    transform: "translate(-50%)",
    cursor: "pointer",
  },
  previewContainer: {
    width: "50%",
    height: "50%",
  },
};
