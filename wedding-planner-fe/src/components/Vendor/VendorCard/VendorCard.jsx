/* eslint-disable react/no-danger */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { Card, CardContent, Typography, Box, Stack, Link, Button } from "@mui/material";
import { Add, East, LocationOn } from "@mui/icons-material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import ReviewStar from "@src/components/Global/ReviewCount/ReviewCount";
import { ROUTES } from "@src/lib/constants/routes";
import FeaturedTag from "@src/components/Global/FeaturedTag/FeaturedTag";
import { formatPrice, mapAnswersToQuestions, transformImagePath } from "@src/utils/commonFn";
import DOMPurify from "isomorphic-dompurify";
import { useMemo } from "react";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";

import WishlistButton from "@src/components/Global/WishlistButton/WishlistButton";
import { useDispatch, useSelector } from "react-redux";
import { selectIsAuthenticated, selectUserData } from "@src/store/slices/auth.slice";
import { selectQueryList, updateQueryList } from "@src/store/slices/queryList.slice";
import ErrorService from "@src/services/errorService";
import { ImageSrc } from "@src/theme/Global.styles";
import { useAuthenticatedAction } from "@src/hooks/useAuth";
import { styles } from "./vendorCard.styles";

function VendorCard({
  vendorData,
  customWrapperStyles,
  fromWishlist = false,
  fromBudgetWedding = false,
}) {
  const {
    vendorSlug,
    portfolio,
    businessName,
    city,
    state,
    aboutVendor,
    reviews,
    isSubscriptionActive,
    questionsData,
    additionalQA,
    isFeatured,
  } = vendorData;
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userData = useSelector(selectUserData);
  const queryData = useSelector(selectQueryList);
  const characterLimit = 20;
  const dispatch = useDispatch();
  const handleClick = () => {
    window.open(`${ROUTES.VENDOR.DETAILS}/${vendorSlug}`, "_blank");
  };

  const thumbnailImage = useMemo(() => {
    const temp = portfolio.filter((item) => item?.assetType.includes("image"));

    if (temp.length) {
      return temp[0].assetUrl || null;
    }
    return null;
  }, [portfolio]);

  const location = useMemo(() => `${city[0]?.name}, ${state[0]?.name}`, [city, state]);

  const sanitizedContent = DOMPurify.sanitize(aboutVendor);

  const avgReview = useMemo(() => {
    if (reviews.length > 0) {
      const totalReviewStars = reviews.reduce((acc, review) => acc + review.reviewStar, 0);
      return totalReviewStars / reviews.length;
    }
    return 0;
  }, [reviews]);

  const {
    mainServiceName = "service name",
    mainServicePrice = null,
    showSuffix = false,
  } = useMemo(() => {
    const queWithAns = mapAnswersToQuestions(questionsData, additionalQA);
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
  }, [additionalQA, questionsData]);

  const isWishlist = useMemo(() => {
    if (!fromWishlist) {
      if (!isAuthenticated) {
        return false;
      }
      return vendorData?.wishlist?.length && userData
        ? vendorData?.wishlist.some((wishListItem) => wishListItem.userId === userData?._id)
        : false;
    }
    return fromWishlist;
  }, [isAuthenticated, userData, vendorData.wishlist, fromWishlist]);

  const addToQuery = useAuthenticatedAction(() => {
    const dataExists = queryData?.filter((data) => data?._id === vendorData?._id);
    if (dataExists.length > 0) {
      ErrorService.sendWarnMessage("Vendor already exists in query list");
    } else {
      dispatch(updateQueryList([vendorData]));
      ErrorService.sendOkMessage("Enquiry added in cart");
    }
  });

  return (
    <Card css={[styles.cardWrapper, customWrapperStyles]} onClick={handleClick}>
      {isSubscriptionActive && isFeatured && <FeaturedTag />}
      <WishlistButton
        isWishlisted={isWishlist}
        itemId={vendorData._id}
        itemType="vendor"
        customCss={styles.whishList}
      />
      <Stack position="relative">
        <ImageSrc
          sx={{
            height: 250,
            backgroundImage: `url(${transformImagePath(thumbnailImage)})`,
            backgroundPosition: "center 20%",
          }}
          css={styles.imgWrapper}
        />
        <Box css={styles.fadeInBox} />
      </Stack>

      <CardContent css={styles.cardContent}>
        <Stack direction="column" spacing={2}>
          <Box>
            <Typography variant="h5" gutterBottom color="primary.light2" textTransform="capitalize">
              {businessName}
            </Typography>
            <Stack direction="row" alignItems="center" css={styles.locationWrapper} spacing={0.5}>
              <LocationOn fontSize="12" />
              <StyledPara variant="p6" opacity="0.8">
                {location}
              </StyledPara>
            </Stack>
          </Box>
          <StyledPara opacity="0.8" css={styles.description}>
            {sanitizedContent.length > characterLimit ? (
              <span
                dangerouslySetInnerHTML={{
                  __html: `${sanitizedContent.substring(0, characterLimit)}...`,
                }}
              />
            ) : (
              <span dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
            )}{" "}
            <StyledPara>
              {sanitizedContent.length > characterLimit && (
                <Link component="button" variant="p6" onClick={handleClick}>
                  Read More
                </Link>
              )}
            </StyledPara>
          </StyledPara>
          <ReviewStar rating={avgReview} reviewCount={reviews.length} />
          <Stack direction="column" gap={0.5} css={styles.priceWrapper} pb={1}>
            <StyledPara variant="p6" textTransform="capitalize" fontWeight={500}>
              {mainServiceName}
            </StyledPara>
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
          </Stack>
          {fromBudgetWedding ? (
            <Button
              variant="outlined"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                addToQuery();
              }}
              endIcon={<Add fontSize="small" />}
            >
              Add For Enquiry
            </Button>
          ) : (
            <Box css={styles.enquiry}>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleClick}
                endIcon={<East fontSize="small" />}
              >
                More Info
              </Button>

              <Button
                variant="contained"
                color="primary"
                onClick={(e) => {
                  e.stopPropagation();
                  addToQuery();
                }}
                endIcon={<Add fontSize="small" />}
              >
                Add
              </Button>
            </Box>
          )}
          {/* <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1}>
            {tags && (
              <>
                {tags?.slice(0, 3)?.map((tag) => (
                  <Box css={styles.tag} key={generateRandomKey(tag)}>
                    <Typography variant="p6">{tag}</Typography>
                  </Box>
                ))}
                {tags?.length > 3 && (
                  <Link component="button" variant="p6">
                    +{tags.length - 3}
                  </Link>
                )}
              </>
            )}
          </Stack> */}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default VendorCard;
