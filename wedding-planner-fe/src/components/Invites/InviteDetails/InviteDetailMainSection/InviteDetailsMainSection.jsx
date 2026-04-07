import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { Call, KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { Box, Button, Container, Divider, Grid, Stack, Typography } from "@mui/material";
import { SectionWrapper, StyledButton } from "@src/theme/Global.styles";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import {
  formatPrice,
  // removeRazorpayOverlay,
  transformImagePath,
} from "@src/utils/commonFn";
import { COLORS } from "@src/lib/constants/colors";

import StyledPara from "@src/components/Global/Mui/StyledPara";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import { selectTags } from "@src/store/slices/siteGlobals";
import { generateRandomKey } from "@src/utils/generate.utils";
import { ROUTES } from "@src/lib/constants/routes";
import {
  message,
  // PAYMENT_STATUS,
  phoneNumber,
} from "@src/lib/constants/invites.constants";
import VideoPreview from "@src/components/Global/AssetPreviewModal/VideoPreview";
// import ErrorService from "@src/services/errorService";
import ShareButton from "@src/components/Global/Share/Share";

// import { useAuthenticatedAction } from "@src/hooks/useAuth";
// import { useCreateOrder } from "@src/services/api/orders.service";
// import { selectUserData } from "@src/store/slices/auth.slice";
// import { makePayment } from "@src/services/razorpayConfig";
import { incrementView } from "@src/services/api/view.service";
import WishlistButton from "@src/components/Global/WishlistButton/WishlistButton";
import { styles } from "./inviteDetailsMainSection.styles";

function InviteDetailsMainSection({
  inviteData,
  // paymentDetails,
  // setPaymentDetails,
  // changePaymentStatusHandle,
}) {
  const router = useRouter();
  const tags = useSelector(selectTags);
  // const userInfo = useSelector(selectUserData);
  // const { mutateAsync: createOrder } = useCreateOrder();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(
      () =>
        incrementView({
          categoryId: inviteData?._id,
          categoryName: "invite",
        }),
      5000
    );
    return () => clearTimeout(timeout);
  }, [inviteData._id]);

  const weddingTheme = useMemo(() => {
    if (inviteData?.weddingTheme?.length > 0) {
      return inviteData?.weddingTheme[0]?.categoryName || "";
    }
    return "";
  }, [inviteData?.weddingTheme]);

  const weddingCulture = useMemo(() => {
    if (inviteData?.weddingCulture?.length > 0) {
      return inviteData?.weddingCulture[0]?.categoryName || "";
    }
    return "";
  }, [inviteData?.weddingCulture]);

  const assets = useMemo(
    () => (inviteData?.assets?.length ? inviteData?.assets : []),
    [inviteData?.assets]
  );

  const allTags = useMemo(() => {
    const temp = [];
    tags.forEach((tag) => {
      temp.push(tag);
      if (tag.subTags.length > 0) {
        tag.subTags.forEach((subTag) => {
          temp.push({
            tagLabel: subTag.subTagLabel,
            _id: subTag._id,
          });
        });
      }
    });
    return temp;
  }, [tags]);

  const assetTags = useMemo(() => {
    if (assets?.length > 0) {
      const tagIds = assets[0].tags || [];
      const tagData = allTags
        .filter((item) => tagIds.includes(item?._id))
        .map((item) => item.tagLabel);
      return tagData;
    }
    return [];
  }, [allTags, assets]);

  const swiperRef = useRef(null);

  const carouselParams = {
    centerActiveSlide: true,
    slidesPerView: 1,
    spaceBetween: 0,
    initialSlide: 0,
    mousewheel: { forceToAxis: true },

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

  const goToSlide = useCallback((slideIndex) => {
    if (swiperRef.current) {
      swiperRef.current.slideTo(slideIndex);
      setCurrentSlideIndex(slideIndex);
    }
  }, []);

  const redirectToTagPage = (label) => {
    router.push(`${ROUTES.GALLERY.INDEX}/${label}`);
  };

  const handleEnquireClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };
  // const onSuccessHandler = (response) => {
  //   setPaymentDetails({
  //     ...paymentDetails,
  //     orderId: response.razorpay_order_id,
  //     transactionId: response.razorpay_payment_id,
  //     inviteTitle: inviteData.title,
  //     inviteUrl: `${ROUTES.INVITES.INVITE_DETAILS}/${inviteData.inviteSlug}`,
  //   });
  //   changePaymentStatusHandle(PAYMENT_STATUS.SUCCESS);
  //   removeRazorpayOverlay();
  // };
  // const onFailureHandler = (data) => {
  //   const { error } = data;
  //   setPaymentDetails({
  //     ...paymentDetails,
  //     orderId: error?.metadata?.order_id,
  //     transactionId: error?.metaData?.payment_id,
  //     inviteTitle: inviteData.title,
  //     inviteUrl: `ROUTES.INVITES.INVITE_DETAILS}/${inviteData.inviteSlug}`,
  //     paymentFailedMessage: error?.description,
  //   });
  //   changePaymentStatusHandle(PAYMENT_STATUS.FAILURE);
  //   removeRazorpayOverlay();
  // };
  // // eslint-disable-next-line consistent-return
  // const handlePaymentClick = useAuthenticatedAction(async () => {
  //   if (!inviteData?.price) {
  //     ErrorService.sendErrorMessage(
  //       "There is some glitch in our system, we are solving that, Thanks for patience"
  //     );
  //     return null;
  //   }

  //   const payload = {
  //     customerId: userInfo._id,
  //     inviteId: inviteData?._id,
  //     pricePerUnit: 50,
  //     totalPrice: inviteData.price,
  //   };
  //   const result = await createOrder(payload);
  //   if (result) {
  //     setPaymentDetails({
  //       amount: result.amount / 100,
  //     });
  //   }
  //   result.phoneNumber = userInfo.phoneNumber;
  //   await makePayment(result, onSuccessHandler, onFailureHandler);
  // });
  const isWishlist = useMemo(() => inviteData?.wishlist?.length > 0, [inviteData.wishlist]);
  return (
    <SectionWrapper component="section" pt="0!important">
      <Container>
        <Grid container css={styles.cardWrapper}>
          <Grid item xs={12} md={6} css={styles.carouselWrapper}>
            <CarouselDynamic
              params={carouselParams}
              {...navigationButtons}
              containerClassName="carousel-container"
              itemClassName="carousel-item"
              getSwiper={setSwiper}
            >
              {assets.map((data) => (
                <Box key={data._id} css={styles.imageWrapper}>
                  {data?.videoUrl ? (
                    <VideoPreview url={data?.videoUrl} />
                  ) : (
                    <img src={transformImagePath(data?.assetUrl)} alt={data.album} loading="lazy" />
                  )}
                </Box>
              ))}
            </CarouselDynamic>
            <Stack
              width="100%"
              direction="row"
              alignItems="center"
              spacing={2}
              justifyContent={
                assets.length === 2 || assets.length === 3 ? "center" : "space-between"
              }
            >
              {assets.map((asset, _idx) => (
                <StyledButton
                  variant="outlined"
                  key={asset._id}
                  size="small"
                  onClick={() => goToSlide(_idx)}
                  btnBg={currentSlideIndex === _idx ? COLORS.GLOBAL.SECONDARY2 : ""}
                >
                  Page {_idx + 1}
                </StyledButton>
              ))}
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            height="100%"
            css={styles.contentWrapper}
            p={4}
            pt={{ xs: 4, md: 0 }}
          >
            <Stack height="100%" direction="column" spacing={2}>
              <Stack direction="row" alignItems="flex-start" justifyContent="flex-end" spacing={1}>
                <WishlistButton
                  customCss={styles.whishList}
                  isWishlisted={isWishlist}
                  itemId={inviteData._id}
                  itemType="invite"
                />
                <ShareButton
                  postUrl={window.location.href}
                  description="Explore beautifully crafted invitations tailored to every occasion. Click to see unique designs from our collection and find the perfect way to announce your special event. Start your celebration with style!"
                />
              </Stack>
              <Box>
                <Typography variant="h4" gutterBottom>
                  {inviteData?.title}
                </Typography>
                <StyledPara opacity="0.5">{inviteData?.description}</StyledPara>
              </Box>

              <LabelWithValueBox
                label="Wedding Theme"
                value={weddingTheme}
                color={COLORS.GLOBAL.PRIMARY1}
              />
              <LabelWithValueBox
                label="Wedding Culture"
                value={weddingCulture}
                color={COLORS.GLOBAL.PRIMARY1}
              />

              <Box>
                <StyledPara opacity="0.6" gutterBottom color={COLORS.GLOBAL.PRIMARY1}>
                  Tags
                </StyledPara>
                <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1} marginTop={1}>
                  {assetTags.map((tag) => (
                    <Box
                      css={styles.tag}
                      key={generateRandomKey(tag)}
                      onClick={() => redirectToTagPage(tag)}
                    >
                      <Typography variant="body2">{tag}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
              <Typography variant="h3" lineHeight={1} color="primary" py={1}>
                {formatPrice(inviteData?.price || 0)}
              </Typography>
              <Box pt={2}>
                <StyledPara variant="p6" gutterBottom>
                  Let&apos;s Customize It! Chat with us on WhatsApp to tailor everything to your
                  needs.
                </StyledPara>
                <Stack direction="row" spacing={2} pt={2}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    endIcon={<Call fontSize="small" />}
                    onClick={handleEnquireClick}
                  >
                    Call/Chat
                  </Button>
                  {/* <Button
                    fullWidth
                    variant="contained"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePaymentClick();
                    }}
                  >
                    Buy Now
                  </Button> */}
                </Stack>
              </Box>
            </Stack>
          </Grid>
        </Grid>
        <Divider css={styles.divider} />
      </Container>
    </SectionWrapper>
  );
}

export default InviteDetailsMainSection;
