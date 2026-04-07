import { Container, Divider, Stack } from "@mui/material";
import { useMediaQuery } from "@mui/system";
import { useError } from "@src/hooks/useError";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getAllReviews } from "@src/services/api/reviews.services";
import { selectUserData } from "@src/store/slices/auth.slice";
import { useSelector } from "react-redux";
import ReviewMessagesList from "../Vendor/VendorDetails/VendorDetailsContentSection/VendorDetailsReviewSection/VendorDetailsReviewsMessage";
import StyledText from "../Global/Mui/StyledText";

function MyReviewsContainer(props) {
  useError(props?.error);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isInfiniteScroll = true;
  const user = useSelector(selectUserData);
  // @ API Fns:
  const fetchVendorReviews = ({ pageParam }) =>
    getAllReviews({
      userId: user?._id,
      page: pageParam,
      limit: 10,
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
          data: props?.reviewsData,
          totalCount: props?.totalCount,
        },
      ],
      pageParams: [undefined],
    }),
  });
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
  const allReviewsTotalCount = data?.pages.flatMap((page) => page.totalCount)[0] || 0;
    
  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <Stack spacing={{ xs: 2, md: 5 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent={isSDown ? "flex-start" : "center"}
            gap={isSDown ? 1 : 2}
            width="100%"
            css={globalStyles.headingWrapper}
            mb={4}
          >
            {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
            <StyledText
              variant="h2"
              title="my Reviews"
              textTransform="capitalize"
              textAlign="center"
              highlights={[
                {
                  text: "wishlist",
                  props: {
                    as: "span",
                    variant: "h2",
                    textAlign: "center",
                  },
                },
              ]}
              showArrow={isSDown}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <ReviewMessagesList
            reviews={props?.reviewsData || []}
            totalCount={allReviewsTotalCount}
            isInfiniteScroll
            fromMyReviws
          />
          <Divider />
        </Stack>
      </Container>
    </SectionWrapper>
  );
}
export default MyReviewsContainer;
