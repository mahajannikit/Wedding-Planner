import React from "react";
import Rating from "@mui/material/Rating";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { styled } from "@mui/material/styles";
import { COLORS } from "@src/lib/constants/colors";
import { Stack } from "@mui/material";
import StyledPara from "../Mui/StyledPara";

const StyledRating = styled(Rating)({
  "& .MuiRating-iconFilled": {
    color: COLORS.GLOBAL.PRIMARY1,
  },
});

function ReviewStar({ rating, reviewCount = null, ...props }) {
  return (
    <Stack alignItems="center" direction="row" {...props}>
      <StyledRating
        name="half-rating-read"
        defaultValue={rating}
        precision={0.1}
        readOnly
        emptyIcon={<StarBorderIcon fontSize="inherit" />}
      />
      {reviewCount !== null && (
        <StyledPara variant="p6" ml={1} opacity="0.5">
          ({reviewCount} Reviews)
        </StyledPara>
      )}
    </Stack>
  );
}

export default ReviewStar;
