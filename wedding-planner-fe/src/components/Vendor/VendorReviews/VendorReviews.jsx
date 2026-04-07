import { useRouter } from "next/router";
import { useInfiniteQuery } from "@tanstack/react-query";
import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Add, ChevronLeft } from "@mui/icons-material";
import { Collapse, IconButton, Stack, Typography } from "@mui/material";

import { useAuthenticatedAction } from "@src/hooks/useAuth";
import { COLORS } from "@src/lib/constants/colors";
import { getAllReviews, useCreateReview } from "@src/services/api/reviews.services";
import { selectUserData } from "@src/store/slices/auth.slice";
import { StyledButton } from "@src/theme/Global.styles";
import Loading from "@src/components/Global/Loading/Loading";
import StyledPara from "@src/components/Global/Mui/StyledPara";

import AddReview from "../VendorDetails/VendorDetailsContentSection/VendorDetailsReviewSection/VendorDetailsAddReview";
import RatingDistribution from "../VendorDetails/VendorDetailsContentSection/VendorDetailsReviewSection/VendorDetailsReviewDistribution";
import ReviewMessagesList from "../VendorDetails/VendorDetailsContentSection/VendorDetailsReviewSection/VendorDetailsReviewsMessage";

function VendorReviews({
  id,
  reviews,
  totalCount,
  averageRating,
  reviewDistribution,
  showHeader,
  showBackIcon,
  isInfiniteScroll,
  customWrapperStyles,
  vendorId,
  vendorSlug,
}) {
  const router = useRouter();
  const user = useSelector(selectUserData);
  // @ API Fns:
  const fetchVendorReviews = ({ pageParam }) =>
    getAllReviews({
      ...(vendorSlug ? { vendorSlug } : { vendorId }),
      page: pageParam,
      limit: isInfiniteScroll ? 10 : 5,
    });
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["reviews"],
    queryFn: fetchVendorReviews,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const pagesFetched = allPages.reduce((total, page) => total + page.data.length, 0);
      if (pagesFetched < lastPage.totalCount) {
        return allPages.length + 1;
      }
      return undefined;
    },
    initialData: () => ({
      pages: [
        {
          data: reviews,
          totalCount,
          averageRating,
          reviewDistribution,
        },
      ],
      pageParams: [undefined],
    }),
  });

  const { mutate: createReview, isLoading: createReviewLoading } = useCreateReview();

  // @ States:
  const [isAddReviewOpen, setIsAddReviewOpen] = useState(false);

  // @Computed Data's:
  // Flatten the pages of reviews into a single array
  const allReviewsData = data?.pages.flatMap((page) => page.data) || [];

  const avgRatingAndReviewDistribution =
    data?.pages.flatMap((page) => ({
      averageRating: page.averageRating,
      reviewDistribution: page.reviewDistribution,
    }))[0] || {};

  const allReviewsTotalCount = data?.pages.flatMap((page) => page.totalCount)[0] || 0;

  const allReviewsByRating = useMemo(() => {
    const temp = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    };
    if (avgRatingAndReviewDistribution?.reviewDistribution?.length > 0) {
      avgRatingAndReviewDistribution?.reviewDistribution.forEach((item) => {
        temp[item._id] = item.count;
      });
    }

    return temp;
  }, [avgRatingAndReviewDistribution?.reviewDistribution]);

  // @ Effects:
  useEffect(() => {
    if (isInfiniteScroll) {
      const handleScroll = () => {
        if (
          window.innerHeight + document.documentElement.scrollTop + 1.5 >=
            document.documentElement.scrollHeight &&
          hasNextPage &&
          !isFetchingNextPage
        ) {
          fetchNextPage();
        }
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }

    return () => {};

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // @ Handlers:
  const handleAddReviewOpen = useAuthenticatedAction(() => setIsAddReviewOpen(true));

  const handleAddReviewClose = () => setIsAddReviewOpen(false);

  const getReviewMessageHandler = async (reviewData) => {
    await createReview({
      userId: user._id,
      ...(vendorSlug ? { vendorSlug } : { vendorId }),
      ...reviewData,
    });
    setIsAddReviewOpen(false);
  };

  const handleBack = () => router.back();

  return (
    <Stack id={id} direction="column" spacing={2} height="100%" css={customWrapperStyles}>
      {showHeader && (
        <>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 0 }}
            justifyContent="space-between"
          >
            <Stack direction="row" alignItems="center" spacing={0.5}>
              {showBackIcon && (
                <IconButton size="small" onClick={handleBack}>
                  <ChevronLeft />
                </IconButton>
              )}
              <Typography variant="h4" fontWeight="500">
                Rating & Reviews
              </Typography>
            </Stack>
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
        </>
      )}

      <RatingDistribution
        rating={
          (avgRatingAndReviewDistribution?.averageRating &&
            avgRatingAndReviewDistribution?.averageRating[0]?.averageReview) ||
          0
        }
        reviewCount={allReviewsTotalCount || 0}
        distribution={allReviewsByRating}
      />
      <ReviewMessagesList
        reviews={allReviewsData}
        totalCount={allReviewsTotalCount}
        isInfiniteScroll={isInfiniteScroll}
      />
      {isFetchingNextPage ? <StyledPara textAlign="center">Loading more...</StyledPara> : null}
      <Loading isOpen={createReviewLoading} />
    </Stack>
  );
}

export default VendorReviews;
