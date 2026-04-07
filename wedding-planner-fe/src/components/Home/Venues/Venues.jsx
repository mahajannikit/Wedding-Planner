import { useCallback, useMemo, useRef } from "react";
import { Box, Button, Container, Stack, useMediaQuery } from "@mui/material";
import { ArrowRightAlt } from "@mui/icons-material";
import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";
import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import { VENUE_CATEGORY } from "@src/lib/constants/commonCategory.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { transformImagePath } from "@src/utils/commonFn";
import { useRouter } from "next/router";
import StyledText from "@src/components/Global/Mui/StyledText";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import VenueCard from "./VenueCard";
import { styles } from "./venues.styles";

function Venues() {
  const router = useRouter();
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const vendorCategories = useSelector(selectVendorCategories);

  const venues = useMemo(() => {
    const venueCategory = vendorCategories?.find(
      (item) => item.categoryName === VENUE_CATEGORY.VENUES
    );

    const temp = venueCategory?.subCategory?.map((item) => ({
      id: item?._id,
      title: item?.subCategoryName,
      src: transformImagePath(item?.subCategoryThumbnail),
      href: `${ROUTES.VENDOR.INDEX}${item?.subCategorySlug}`,
    }));

    return temp;
  }, [vendorCategories]);

  const swiperRef = useRef(null);

  const carouselParams = {
    breakpoints: {
      [BREAKPOINTS.S]: {
        spaceBetween: 20,
      },
      [BREAKPOINTS.M]: {
        spaceBetween: 20,
      },
      [BREAKPOINTS.L]: {
        spaceBetween: 30,
      },
    },
    mousewheel: { forceToAxis: true },
    loop: true,
    effect: "coverflow",
    coverFlowEffect: true,
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2.5,
    },
    pagination: {
      clickable: true,
    },
  };

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const handleRedirect = () => {
    router.push(`${ROUTES.VENDOR.VENUES}`);
  };

  return (
    <SectionWrapper as="section">
      <Container css={styles.container}>
        <img src="/assets/svg/feather.svg" alt="" css={styles.featherBackdrop} />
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
            title="Venues That Inspire Love Stories"
            highlights={[
              {
                text: "Venues",
                props: {
                  as: "span",
                  variant: "h2",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <StyledPara textAlign={isSDown ? "left" : "center"} mt={1}>
          Where Stories Unfold. Iconic venues for unforgettable moments.
        </StyledPara>
        <Box css={styles.venuesCarouselWrapper}>
          <CarouselDynamic
            params={carouselParams}
            shortSwipes
            centerActiveSlide
            containerClassName="carousel-container"
            itemClassName="carousel-item"
            getSwiper={setSwiper}
          >
            {venues?.map((data) => (
              <VenueCard key={data.id} href={data.href} src={data.src} title={data.title} />
            ))}
          </CarouselDynamic>
        </Box>
        <Stack direction="row" alignItems="center" justifyContent="center" mt={2}>
          <Button variant="outlined" endIcon={<ArrowRightAlt />} onClick={handleRedirect}>
            View All Venues
          </Button>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default Venues;
