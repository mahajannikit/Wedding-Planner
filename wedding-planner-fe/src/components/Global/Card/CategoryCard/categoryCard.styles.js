import { ButtonBase, Typography, styled } from "@mui/material";
import { COLORS } from "@src/lib/constants/colors";
import { RADIUS } from "@src/lib/constants/radius";

export const styles = {
  arrowIconButton: {
    "& svg": {
      color: COLORS.GLOBAL.SECONDARY2,
    },
  },
};

export const ImageButton = styled(ButtonBase)(() => ({
  position: "relative",
  width: "100%",
  height: 200,
  borderRadius: RADIUS.RADIUS_20,

  "&:hover, &.Mui-focusVisible": {
    zIndex: 1,
    "& .MuiImageBackdrop-root": {
      opacity: 0.15,
    },
    "& .MuiImageMarked-root": {
      opacity: 0,
    },
    "& .MuiTypography-root": {
      border: `4px solid ${COLORS.GLOBAL.SECONDARY2}`,
    },
  },

  "&.active, &.Mui-focusVisible": {
    zIndex: 1,
    "& .MuiImageBackdrop-root": {
      opacity: 0.15,
    },
    "& .MuiImageMarked-root": {
      opacity: 0,
    },
    "& .MuiTypography-root": {
      border: `4px solid ${COLORS.GLOBAL.SECONDARY2}`,
    },
  },
}));

export const ImageSrc = styled("span")({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: "cover",
  backgroundPosition: "center 40%",
  borderRadius: RADIUS.RADIUS_20,
});

export const Image = styled("span")(({ theme }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.common.white,
}));

export const ImageBackdrop = styled("span")(({ theme }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create("opacity"),
  borderRadius: RADIUS.RADIUS_20,
}));

export const StyledTypo = styled(Typography)(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(4),
  paddingTop: theme.spacing(2),
  paddingBottom: `calc(${theme.spacing(1)} + 6px)`,
  color: COLORS.GLOBAL.SECONDARY2,
  textTransform: "capitalize",
  width: "80%",
  textAlign: "center",
}));

export const ImageMarked = styled("span")(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: COLORS.GLOBAL.SECONDARY2,
  position: "absolute",
  bottom: -2,
  left: "calc(50% - 9px)",
  transition: theme.transitions.create("opacity"),
}));
