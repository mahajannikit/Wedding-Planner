import { useCallback, useRef } from "react";
import { Box, Stack } from "@mui/material";

import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import { styles } from "./testimonials.styles";
import data from "./data.json";

function IgImageGrid() {
  const swiperRef = useRef(null);

  const carouselParams = {
    spaceBetween: 16,
    mousewheel: { forceToAxis: true },
    pagination: {
      clickable: true,
    },
  };

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  return (
    <Stack alignItems="center">
      <Stack alignItems="center" css={styles.igImageContainer} p={1}>
        <Box p={2} textAlign="center">
          <StyledText variant="h4" title="Captured Moments, Shared Joys" gutterBottom />
          <StyledPara mt={1}>
            Moments of Love. Join our celebration of love on Instagram.
          </StyledPara>
        </Box>
        <Box css={styles.igImageCarouselWrapper}>
          <CarouselDynamic
            params={carouselParams}
            shortSwipes
            containerClassName="ig-image-carousel-container"
            itemClassName="ig-image-carousel-item"
            getSwiper={setSwiper}
          >
            {data.map((image) => (
              <Box
                component="a"
                href={image.postUrl}
                target="_blank"
                key={image._id}
                css={styles.igImageCard}
              >
                <img src={image.imgUrl} alt={image._id} />
              </Box>
            ))}
          </CarouselDynamic>
        </Box>
      </Stack>
    </Stack>
  );
}

export default IgImageGrid;
