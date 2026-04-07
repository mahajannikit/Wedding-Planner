import { alpha } from "@mui/system";
import { MQ } from "@src/lib/constants/breakpoints";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  listItemWrapper: {
    padding: 0,
  },
  listItemText: {
    opacity: 0.8,
  },
  sortByTextField: {
    width: "20%",
  },
  imageListWrapper: {
    width: "100%",
    "&.MuiImageList-root": {
      columnCount: "2 !important",

      [MQ.M]: {
        columnCount: "3 !important",
      },

      [MQ.L]: {
        columnCount: "5 !important",
      },
    },
  },
  imageListItem: {
    borderRadius: RADIUS.RADIUS_20,
    position: "relative !important",
    overflow: "hidden",
  },
  iconWrapper: {
    position: "absolute",
    top: 0,
    width: "100%",
    color: COLORS.GLOBAL.WHITE,
    background: alpha(COLORS.GLOBAL.BLACK, 0.5),
    borderTopLeftRadius: RADIUS.RADIUS_20,
    borderTopRightRadius: RADIUS.RADIUS_20,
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
    width: "600px",
    height: "50vh",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  closePreviewModalBtn: {
    position: "absolute",
    background: COLORS.GLOBAL.PRIMARY1,
    color: COLORS.GLOBAL.WHITE,
    top: SPACING.SIZE_24,
    right: SPACING.SIZE_24,
  },
  albumGridWrapper: {
    paddingLeft: SPACING.SIZE_16,
  },
  albumThumbnailWrapper: {
    position: "relative",
    width: "100%",
    height: "350px",
    borderRadius: RADIUS.RADIUS_20,
    overflow: "hidden",

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  albumIconWrapper: {
    top: 0,
  },
};
