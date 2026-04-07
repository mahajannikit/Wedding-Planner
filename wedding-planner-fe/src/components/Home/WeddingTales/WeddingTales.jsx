import { useCallback, useMemo, useRef } from "react";
import { Box, Button, Container, Stack, useMediaQuery } from "@mui/material";
import { ArrowRightAlt } from "@mui/icons-material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";
import { selectTrendingWeddingTales } from "@src/store/slices/siteGlobals";
import moment from "moment";
import { transformImagePath } from "@src/utils/commonFn";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import WeddingTalesCard from "./WeddingTalesCard";
import { styles } from "./weddingTales.styles";

function WeddingTales() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const swiperRef = useRef(null);
  const router = useRouter();
  const trendingWeddingTales = useSelector(selectTrendingWeddingTales);

  const realWeddingsData = useMemo(
    () =>
      trendingWeddingTales.map((tale) => ({
        id: tale?._id,
        title: `${tale?.groomName} & ${tale?.brideName}`,
        date: moment(tale?.weddingDate, "DD/MM/YYYY").format("DD.MM.YYYY"),
        src: transformImagePath(tale?.banner),
        slug: tale?.slug,
      })),
    [trendingWeddingTales]
  );

  const carouselParams = {
    freeScroll: false,
    slidesPerView: "1",
    pagination: {
      clickable: true,
    },
  };
  const redirectWeddingTales = () => {
    router.push(ROUTES.WEDDING_TALES.INDEX);
  };
  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  return (
    <SectionWrapper as="section" pt="0 !important">
      <Container css={styles.container}>
        {!isSDown && (
          <>
            <img
              src="/assets/svg/hangingLantern.svg"
              alt="lantern"
              css={[styles.lantern, styles.lantern1]}
            />
            <img
              src="/assets/svg/hangingLantern.svg"
              alt="lantern"
              css={[styles.lantern, styles.lantern2]}
            />
            <img
              src="/assets/svg/hangingLantern.svg"
              alt="lantern"
              css={[styles.lantern, styles.lantern3]}
            />{" "}
            <img
              src="/assets/svg/hangingLantern.svg"
              alt="lantern"
              css={[styles.lantern, styles.lantern4]}
            />
          </>
        )}

        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
          mt={{ xs: "40px", sm: "48px" }}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title="Wedding Tales of Tying the Knot"
            textAlign="center"
            highlights={[
              {
                text: "Wedding Tales",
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
          Love Stories Brought to Life. Inspiration from couples like you.
        </StyledPara>
        <Box css={styles.carouselWrapper}>
          <CarouselDynamic
            params={carouselParams}
            containerClassName="carousel-container"
            itemClassName="carousel-item"
            getSwiper={setSwiper}
          >
            {realWeddingsData.map((item) => (
              <WeddingTalesCard key={item?.id} {...item} />
            ))}
          </CarouselDynamic>
        </Box>
        <Stack direction="row" alignItems="center" justifyContent="center">
          <Button variant="contained" endIcon={<ArrowRightAlt />} onClick={redirectWeddingTales}>
            View All Tales
          </Button>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTales;
