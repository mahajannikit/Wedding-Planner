import { Rating } from "@mui/material";
import { RADIUS } from "@src/lib/constants/radius";
import { SPACING } from "@src/lib/constants/spacing";
import { styled } from "@mui/material/styles";

export const styles = {
  userReviewCountBar: {
    flex: 1,
    borderRadius: RADIUS.RADIUS_20,
    height: SPACING.SIZE_08,

    "& .MuiLinearProgress-bar": {
      borderRadius: RADIUS.RADIUS_20,
    },
  },
  addReviewWrapper: {
    padding: SPACING.SIZE_16,
    borderRadius: RADIUS.RADIUS_20,
  },
};

export const StyledRating = styled(Rating)(({ theme }) => ({
  "& .MuiRating-iconEmpty .MuiSvgIcon-root": {
    color: theme.palette.action.disabled,
  },
}));
