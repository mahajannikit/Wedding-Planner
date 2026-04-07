import { Delete, East, Star } from "@mui/icons-material";
import { Avatar, Box, Button, Divider, IconButton, Stack, Typography, alpha } from "@mui/material";
import Loading from "@src/components/Global/Loading/Loading";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { COLORS } from "@src/lib/constants/colors";
import { useDeleteReview } from "@src/services/api/reviews.services";
import { selectUserData } from "@src/store/slices/auth.slice";
import moment from "moment";
import { useRouter } from "next/router";
import { useState } from "react";
import { useSelector } from "react-redux";

function ReviewItem({ review, allReviews, index, currentUserId, handleDelete, fromMyReviws }) {
  return (
    <Stack direction="row" spacing={2} className="parsed-html-wrapper">
      <Avatar />
      <Stack flex={1} direction="column" spacing={3}>
        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography variant="p5" fontWeight="bold" textTransform="capitalize">
              {fromMyReviws
                ? `${review?.vendor[0]?.businessName}`
                : `${review?.user[0]?.firstName} ${review?.user[0]?.lastName}`}
            </Typography>
          </Box>
          <Stack direction="row" alignItems="center" spacing={1}>
            <StyledPara variant="p6" opacity="0.5">
              {moment(review?.createdAt).fromNow()}
            </StyledPara>
            <Stack direction="row">
              <Star fontSize="small" color="primary" />
              <Typography variant="p5">{review?.reviewStar}</Typography>
            </Stack>
            {currentUserId === review.userId && (
              <IconButton size="small" onClick={() => handleDelete(review._id)}>
                <Delete fontSize="small" color="error" />
              </IconButton>
            )}
          </Stack>
        </Stack>
        <ReadMore maxCharacterCount={200}>{review?.reviewComment}</ReadMore>
        {allReviews.length - 1 !== index && <Divider />}
      </Stack>
    </Stack>
  );
}

function ReviewMessagesList({ reviews, totalCount, isInfiniteScroll, fromMyReviws }) {
  const router = useRouter();
  const user = useSelector(selectUserData);
  const [filter, setFilter] = useState("AllReviews");
  const { mutate: deleteReview, isLoading: deleteReviewLoading } = useDeleteReview();

  const filteredReviews =
    filter === "AllReviews"
      ? reviews
      : reviews.filter((review) => review?.reviewStar === parseInt(filter, 10));

  const handleDelete = (reviewId) => {
    deleteReview(reviewId);
  };

  const redirectToViewMore = () => {
    router.push(`${router.asPath}/all-reviews`);
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 2, md: 0 }}
        justifyContent={{ xs: "flex-start", md: "space-between" }}
        alignItems={{ xs: "flex-start", md: "center" }}
      >
        <StyledText
          variant="h5"
          title={`All Reviews (${totalCount})`}
          highlights={[
            {
              text: `(${totalCount})`,
              props: {
                as: "span",
                variant: "h5",
                color: alpha(COLORS.GLOBAL.BLACK, 0.5),
              },
            },
          ]}
        />
        <Stack direction="row" gap={2} flexWrap="wrap">
          {["AllReviews", "5", "4", "3", "2", "1"].map((star) => (
            <Button
              size="small"
              variant={filter === star ? "contained" : "outlined"}
              key={star}
              onClick={() => setFilter(star)}
            >
              {star} {star !== "AllReviews" && "Star"}
            </Button>
          ))}
        </Stack>
      </Stack>
      {filteredReviews.map((review, _idx) => (
        <ReviewItem
          key={review._id}
          review={review}
          index={_idx}
          allReviews={filteredReviews}
          currentUserId={user?._id}
          handleDelete={handleDelete}
          fromMyReviws={fromMyReviws}
        />
      ))}
      {filteredReviews.length > 0 ? (
        !isInfiniteScroll && (
          <Stack direction="row" justifyContent="flex-end">
            <Button
              size="small"
              variant="outlined"
              endIcon={<East fontSize="small" />}
              onClick={redirectToViewMore}
            >
              View All
            </Button>
          </Stack>
        )
      ) : (
        <StyledPara>No Review added</StyledPara>
      )}
      <Loading isOpen={deleteReviewLoading} />
    </Stack>
  );
}

export default ReviewMessagesList;
