// eslint-disable-next-line no-unused-vars
import { width } from "@mui/system";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";

export const styles = {
  datagrid: {
    "& .MuiDataGrid-main": {
      overflowX: "scroll",
    },
    "& .MuiDataGrid-row": {
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "rgba(0, 0, 0, 0.04)", // Light hover effect
      },
      borderBottom: "2px solid #e0e0e0",
    },
    "& .MuiDataGrid-columnHeaders": {
      backgroundColor: "#fafafa",
      ".MuiDataGrid-columnHeaderTitle": {
        fontWeight: "bold", // Ensure the header text is bold
        width: "200px",
      },
    },
    "& .MuiDataGrid-cell:focus": {
      outline: "none",
    },
    "& .MuiDataGrid-cell:focus-within": {
      outline: "none",
    },
    "& .MuiDataGrid-cell:hover": {
      color: "primary.main",
    },
  },
  imageBox: {
    width: "3.2rem",
    height: "1.3rem",
    "&  img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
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
  modalWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};
