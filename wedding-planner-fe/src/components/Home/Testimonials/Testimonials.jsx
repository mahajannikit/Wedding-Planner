import { useCallback, useRef } from "react";
import { Box, Container, Stack, useMediaQuery } from "@mui/material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { COLORS } from "@src/lib/constants/colors";
import Arrow from "@assets/icons/arrow.svg";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { styles } from "./testimonials.styles";
import TestimonialCard from "./TestimonialCard";
import IgImageGrid from "./IgImageGrid";

const reviewData = [
  {
    id: 1,
    review:
      '"The video invite that you have designed and created for me is best among all of your work on Instagram... maybe I am biased!  And it was your work on Instagram and promptness that impressed me in the first place. A big THANKYOU."',
    author: "Shivani Tripathi",
  },
  {
    id: 2,
    review:
      '"Outstanding photography vendor! They expertly captured our special moments with artistic flair and attention to detail. Their professionalism and creativity made our experience truly unforgettable."',
    author: "Shivam Gupta",
  },
  {
    id: 3,
    review:
      '"Your vendor services exceeded all expectations! The attention to detail, professionalism, and exceptional talent showcased throughout our event was truly outstanding. We are beyond grateful for your dedication in capturing the essence of our special day."',
    author: "Sejal Mishra",
  },
];

function Testimonials() {
  const swiperRef = useRef(null);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const carouselParams = {
    freeScroll: false,
    mousewheel: { forceToAxis: true },
    slidesPerView: "1",
    centerActiveSlide: true,
    initialSlide: 1,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  };

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const navigationButtons = {
    renderNextButton() {
      return (
        <Box className="swiper-button-next">
          <Box className="inner-circle">
            <Arrow />
          </Box>
        </Box>
      );
    },
    renderPrevButton() {
      return (
        <Box className="swiper-button-prev">
          <Box className="inner-circle">
            <Arrow />
          </Box>
        </Box>
      );
    },
  };

  return (
    <SectionWrapper as="section" css={styles.wrapper} pb="0 !important">
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title="Love Notes : Our Couples Speak"
            color={COLORS.GLOBAL.WHITE}
            textAlign="center"
            highlights={[
              {
                text: "Our Couples Speak",
                color: COLORS.GLOBAL.WHITE,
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
        <StyledPara textAlign={isSDown ? "left" : "center"} mt={2} color={COLORS.GLOBAL.WHITE}>
          From Dream to Reality. Our couples share their joy.
        </StyledPara>
        <Box css={styles.carouselWrapper}>
          <CarouselDynamic
            params={carouselParams}
            {...navigationButtons}
            containerClassName="carousel-container"
            itemClassName="carousel-item"
            getSwiper={setSwiper}
          >
            {reviewData.map((data) => (
              <TestimonialCard key={data.id} {...data} />
            ))}
          </CarouselDynamic>
        </Box>
        <IgImageGrid />
      </Container>
    </SectionWrapper>
  );
}

export default Testimonials;
