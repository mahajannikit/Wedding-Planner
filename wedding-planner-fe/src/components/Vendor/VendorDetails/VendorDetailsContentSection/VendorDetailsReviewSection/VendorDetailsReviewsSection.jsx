/* eslint-disable no-plusplus */
import { useMemo, useState } from "react";
import { Collapse, Stack, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import { StyledButton } from "@src/theme/Global.styles";
import { COLORS } from "@src/lib/constants/colors";
import { useAuthenticatedAction } from "@src/hooks/useAuth";
import { useCreateReview, useGetAllReviews } from "@src/services/api/reviews.services";
import Loading from "@src/components/Global/Loading/Loading";
import { useSelector } from "react-redux";
import { selectUserData } from "@src/store/slices/auth.slice";

import RatingDistribution from "./VendorDetailsReviewDistribution";
import ReviewMessagesList from "./VendorDetailsReviewsMessage";
import { styles } from "../vendorDetailsContent.styles";
import AddReview from "./VendorDetailsAddReview";

function VendorDetailsReviewsSection({ id, vendorData }) {
  const user = useSelector(selectUserData);

  // @ API Fns:
  const { data: reviews, isLoading: getAllReviewLoading } = useGetAllReviews({
    vendorId: vendorData?._id,
    limit: 5,
  });

  const { mutate: createReview, isLoading: createReviewLoading, isSuccess } = useCreateReview();

  // @ States:
  const [isAddReviewOpen, setIsAddReviewOpen] = useState(false);

  // @ Handlers:
  const handleAddReviewOpen = useAuthenticatedAction(() => setIsAddReviewOpen(true));
  const handleAddReviewClose = () => setIsAddReviewOpen(false);

  const getReviewMessageHandler = async (data) => {
    await createReview({
      userId: user._id,
      vendorId: vendorData?._id,
      ...data,
    });

    if (isSuccess) {
      setIsAddReviewOpen(false);
    }
  };

  const avgReview = useMemo(() => {
    if (reviews?.data?.length > 0) {
      const totalReviewStars = reviews?.data?.reduce((acc, review) => acc + review.reviewStar, 0);
      return totalReviewStars / reviews.data.length;
    }
    return 0;
  }, [reviews?.data]);

  const allReviewsByRating = useMemo(() => {
    const temp =
      reviews?.data?.reduce((acc, review) => {
        if (review.reviewStar >= 1 && review.reviewStar <= 5) {
          acc[review.reviewStar] = (acc[review.reviewStar] || 0) + 1;
        }
        return acc;
      }, {}) || {};

    for (let i = 1; i <= 5; i++) {
      temp[i] = temp[i] || 0;
    }

    return temp;
  }, [reviews?.data]);

  return (
    <Stack id={id} direction="column" spacing={2} css={styles.contentItemWrapper}>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="h4">Rating & Reviews</Typography>
        <StyledButton
          variant="contained"
          size="small"
          btnBg={COLORS.GLOBAL.SECONDARY2}
          textClr={COLORS.GLOBAL.PRIMARY1}
          startIcon={<Add />}
          onClick={handleAddReviewOpen}
        >
          Add Your Review
        </StyledButton>
      </Stack>
      <Collapse in={isAddReviewOpen} timeout="auto" unmountOnExit>
        <AddReview handleClose={handleAddReviewClose} handleSave={getReviewMessageHandler} />
      </Collapse>
      <RatingDistribution
        rating={avgReview}
        reviewCount={reviews?.totalCount || 0}
        distribution={allReviewsByRating}
      />
      <ReviewMessagesList
        reviews={reviews?.data || []}
        totalCount={reviews?.totalCount}
        loading={getAllReviewLoading}
      />
      <Loading isOpen={createReviewLoading} />
    </Stack>
  );
}

export default VendorDetailsReviewsSection;
