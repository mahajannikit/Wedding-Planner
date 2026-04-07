import React, { useCallback, useMemo, useRef } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { ImageSrc, SectionWrapper } from "@src/theme/Global.styles";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import { Call, KeyboardArrowLeft, KeyboardArrowRight, LocationOn, Mail } from "@mui/icons-material";
import ReviewStar from "@src/components/Global/ReviewCount/ReviewCount";
import FeaturedTag from "@src/components/Global/FeaturedTag/FeaturedTag";
import {
  filterOutVendorPortfolio,
  formatPrice,
  mapAnswersToQuestions,
  transformImagePath,
} from "@src/utils/commonFn";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";
import { QUERY_TYPE } from "@src/lib/constants/modalType.constants";
import ShareButton from "@src/components/Global/Share/Share";
import WishlistButton from "@src/components/Global/WishlistButton/WishlistButton";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "@src/store/slices/auth.slice";
import { styles } from "./vendorDetailsHeroSection.styles";

function VendorDetailsHeroSection({
  vendorData,
  handleEnquiryModalOpen,
  handleCallChatModal,
  userData,
}) {
  const urlPath = window.location.href;
  const { allPhotos } = filterOutVendorPortfolio(vendorData?.portfolio || []);
  const swiperRef = useRef(null);
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const carouselParams = {
    centerActiveSlide: true,
    slidesPerView: 1, // Ensure only one slide is viewed at a time
    spaceBetween: 0, // No space between the slides
    initialSlide: 1, // Start at the second slide (index 1)
    mousewheel: { forceToAxis: true }, // Enhances mouse wheel scrolling

    pagination: {
      clickable: true, // Enables clickable pagination bullets
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  };

  const navigationButtons = {
    renderNextButton() {
      return (
        <Box className="swiper-button-next">
          <KeyboardArrowRight />
        </Box>
      );
    },
    renderPrevButton() {
      return (
        <Box className="swiper-button-prev">
          <KeyboardArrowLeft />
        </Box>
      );
    },
  };

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const location = useMemo(
    () =>
      `${vendorData?.city?.length && vendorData?.city[0].name}, ${
        vendorData?.state?.length && vendorData?.state[0].name
      }`,
    [vendorData]
  );

  const avgReview = useMemo(() => {
    if (vendorData?.reviews.length > 0) {
      const totalReviewStars = vendorData?.reviews.reduce(
        (acc, review) => acc + review.reviewStar,
        0
      );
      return totalReviewStars / vendorData.reviews.length;
    }
    return 0;
  }, [vendorData?.reviews]);

  const {
    mainServiceName = "service name",
    mainServicePrice = null,
    showSuffix = false,
  } = useMemo(() => {
    const queWithAns = mapAnswersToQuestions(vendorData?.questionsData, vendorData?.additionalQA);
    const mainQue = queWithAns.filter(
      (question) => question.questionCategory === QUESTION_CATEGORY.MAIN_SERVICES
    );

    const queForMainServiceName = mainQue.find((item) => !item?.questionLabel?.includes("price"));
    const queForMainServicePrice = mainQue.find((item) => item?.questionLabel?.includes("price"));
    const queForSuffix = mainQue.find((item) => item?.questionLabel?.includes("suffix"));

    return {
      mainServiceName: queForMainServiceName?.answer,
      mainServicePrice: queForMainServicePrice?.answer,
      showSuffix: queForSuffix?.answer === "yes",
    };
  }, [vendorData?.additionalQA, vendorData?.questionsData]);

  const isWishlist = useMemo(() => {
    if (!isAuthenticated) {
      return false;
    }

    return vendorData?.wishlist?.length && userData
      ? vendorData?.wishlist.some((wishListItem) => wishListItem.userId === userData?._id)
      : false;
  }, [isAuthenticated, userData, vendorData.wishlist]);

  return (
    <SectionWrapper pt="1rem !important">
      <Container>
        <Grid container css={styles.cardWrapper} component={Paper} elevation={2}>
          <Grid item xs={12} md={6} height="100%" css={styles.carouselWrapper}>
            <CarouselDynamic
              params={carouselParams}
              {...navigationButtons}
              containerClassName="carousel-container"
              itemClassName="carousel-item"
              getSwiper={setSwiper}
            >
              {allPhotos.slice(0, 5).map((data) => (
                <Box key={data._id} css={styles.imageWrapper}>
                  <ImageSrc
                    sx={{
                      backgroundImage: `url(${transformImagePath(data?.assetUrl)})`,
                      backgroundPosition: "center 10%",
                      minHeight: isSDown ? 400 : "100%",
                    }}
                  />
                </Box>
              ))}
            </CarouselDynamic>
          </Grid>
          <Grid item xs={12} md={6} height="100%" css={styles.contentWrapper} p={4}>
            <Stack
              height="100%"
              direction="column"
              justifyContent="space-between"
              gap={isMdUp ? 0 : 4}
            >
              <Stack direction="column" spacing={2}>
                <Stack
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="flex-end"
                  spacing={1}
                >
                  {vendorData?.isSubscriptionActive && vendorData?.isFeatured && (
                    <FeaturedTag customStyles={styles.featuredTag} />
                  )}
                  <WishlistButton
                    customCss={styles.whishList}
                    isWishlisted={isWishlist}
                    itemId={vendorData._id}
                    itemType="vendor"
                  />
                  <ShareButton
                    postUrl={urlPath}
                    description="Discover amazing services from our featured vendor! Click to learn more about what they offer and how they can make your special day unforgettable."
                  />
                </Stack>

                <Box>
                  <Typography variant="h4" lineHeight={1} color="primary.light2">
                    {vendorData?.businessName}
                  </Typography>
                  <Stack
                    direction="row"
                    alignItems="center"
                    css={styles.locationWrapper}
                    spacing={0.5}
                    marginTop={1}
                  >
                    <LocationOn fontSize="small" />
                    <Typography variant="body2">{location}</Typography>
                  </Stack>
                </Box>

                <ReviewStar rating={avgReview} reviewCount={vendorData?.reviews.length} />

                {/* <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1} marginTop={1}>
                  {tags.map((tag) => (
                    <Box css={styles.tag} key={generateRandomKey(tag)}>
                      <Typography variant="body2">{tag}</Typography>
                    </Box>
                  ))}
                </Stack> */}
              </Stack>

              <Stack direction="column" gap={0.5} css={styles.priceWrapper}>
                {mainServicePrice ? (
                  formatPrice(mainServicePrice) && (
                    <Typography variant="h4" lineHeight={1} color="primary.light2">
                      {formatPrice(mainServicePrice)}&nbsp;
                      {showSuffix ? (
                        <Typography component="span" variant="p6">
                          /day
                        </Typography>
                      ) : null}
                    </Typography>
                  )
                ) : (
                  <Typography variant="h4" lineHeight={1} color="primary.light2">
                    Price Not Available
                  </Typography>
                )}
                <StyledPara variant="p6" textTransform="capitalize" fontWeight={500}>
                  For {mainServiceName}
                </StyledPara>
              </Stack>

              {/* Action Buttons */}
              <Stack direction="row" spacing={2}>
                <Button
                  color="primary"
                  fullWidth
                  variant="outlined"
                  startIcon={<Call />}
                  onClick={handleCallChatModal}
                >
                  View Contact
                </Button>
                <Button
                  color="primary"
                  fullWidth
                  variant="contained"
                  startIcon={<Mail />}
                  onClick={() => handleEnquiryModalOpen(QUERY_TYPE.BOOKING)}
                >
                  More Info
                </Button>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </SectionWrapper>
  );
}

export default VendorDetailsHeroSection;
