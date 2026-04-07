import { useCallback, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { Box, Container, Stack, useMediaQuery } from "@mui/material";

import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { transformImagePath } from "@src/utils/commonFn";
import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import { ROUTES } from "@src/lib/constants/routes";
import StyledText from "@src/components/Global/Mui/StyledText";
import CategoryCard from "@src/components/Global/Card/CategoryCard/CategoryCard";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { styles } from "./vendorCategories.styles";

function VendorCategories() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const siteGlobals = useSelector(selectVendorCategories);
  const swiperRef = useRef(null);
  const slides = useMemo(
    () =>
      siteGlobals.map((data) => ({
        id: data._id,
        title: data.categoryName,
        src: transformImagePath(data.thumbnail),
        href: `${ROUTES.VENDOR.INDEX}${data.categorySlug}`,
      })),
    [siteGlobals]
  );

  const carouselParams = {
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

  return (
    <SectionWrapper as="section" css={styles.wrapper}>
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
            title="Curated Vendors for Every Dream"
            textAlign="center"
            highlights={[
              {
                text: "Vendors",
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
        <StyledPara textAlign={isSDown ? "left" : "center"} mt={1}>
          Find Your Dream Team. Top vendors for every wedding vision.
        </StyledPara>
        <Box css={styles.carouselWrapper}>
          <CarouselDynamic
            params={carouselParams}
            shortSwipes
            containerClassName="carousel-container"
            itemClassName="carousel-item"
            getSwiper={setSwiper}
          >
            {slides.map((slide) => (
              <CategoryCard key={slide?._id} {...slide} />
            ))}
          </CarouselDynamic>
        </Box>
      </Container>
    </SectionWrapper>
  );
}

export default VendorCategories;
