import { Box, Button, Container, Stack, Typography, useMediaQuery } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useCallback, useRef } from "react";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";
import { COLORS } from "@src/lib/constants/colors";
import InviteCard from "../InviteCard/InviteCard";
import { styles } from "./invitesByTypeCarosuel.styles";

const content = {
  [INVITES_TYPE.WEDDING_CARD]: {
    title: "Elegant Invitations — Over {num} Styles",
    highlight: "Invitations",
    para: "Craft a lasting first impression with our elegant Wedding Cards, designed to echo the sophistication of your special day. Each card combines luxury and personal touch to enchant your guests.",
  },
  [INVITES_TYPE.SAVE_THE_DATE]: {
    title: "Mark the Moment — {num} Unique Designs",
    highlight: "Moment",
    para: "Craft a lasting first impression with our elegant Wedding Cards, designed to echo the sophistication of your special day. Each card combines luxury and personal touch to enchant your guests.",
  },
  [INVITES_TYPE.VIDEO_CARD]: {
    title: "Dynamic Video Invites — {num} Creative Options",
    highlight: "Video Invites",
    para: "Revolutionize your wedding announcements with our customizable Video Cards. Share your joy through a personal and interactive experience that promises to captivate your guests.",
  },
  similar: {
    title: "Explore Similar Invitations",
    highlight: "Invitations",
    para: "Browse our curated selection of similar invites to find the perfect match for your event. Each design is crafted to inspire and enhance your special occasion, ensuring every detail aligns with your vision. Discover the ideal invitation that resonates with your style and preferences today.",
  },
};

function InvitesByTypeCarousel({
  inviteType,
  invites,
  totalCount,
  paymentDetails,
  setPaymentDetails,
  changePaymentStatusHandle,
  props,
}) {
  const router = useRouter();
  const swiperRef = useRef(null);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const carouselParams = {
    slidesPerView: isSDown ? 1 : "auto",
    breakpoints: {
      [BREAKPOINTS.XS]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.S]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.M]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.L]: {
        spaceBetween: 24,
      },
    },
    mousewheel: { forceToAxis: true },
    pagination: {
      clickable: true,
    },
  };

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const redirectToPage = () => {
    router.push(`${ROUTES.INVITES.INDEX}/${inviteType}`);
  };

  return (
    <SectionWrapper {...props}>
      <Container>
        <Stack spacing={2}>
          <Stack
            direction="row"
            alignItems="center"
            gap={isSDown ? 1 : 2}
            width="100%"
            css={globalStyles.headingWrapper}
          >
            <StyledText
              variant="h2"
              title={content[inviteType].title.replace("{num}", totalCount)}
              highlights={[
                {
                  text: content[inviteType].highlight,
                  props: {
                    as: "span",
                    variant: "h2",
                  },
                },
              ]}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <StyledPara>{content[inviteType].para}</StyledPara>
          <Box css={styles.carouselWrapper}>
            {invites.length > 0 ? (
              <CarouselDynamic
                params={carouselParams}
                shortSwipes
                containerClassName="carousel-container"
                itemClassName="carousel-item"
                getSwiper={setSwiper}
              >
                {invites.map((slide) => (
                  <InviteCard
                    key={slide._id}
                    {...slide}
                    paymentDetails={paymentDetails}
                    setPaymentDetails={setPaymentDetails}
                    changePaymentStatusHandle={changePaymentStatusHandle}
                  />
                ))}
              </CarouselDynamic>
            ) : (
              <Typography fontWeight={600} color={COLORS.PRIMARY.light}>No Invites Available Right Now.</Typography>
            )}
          </Box>
          {invites.length > 0 && (
            <Stack direction="row" alignItems="center" justifyContent="center">
              <Button variant="outlined" onClick={redirectToPage}>
                View More
              </Button>
            </Stack>
          )}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default InvitesByTypeCarousel;
