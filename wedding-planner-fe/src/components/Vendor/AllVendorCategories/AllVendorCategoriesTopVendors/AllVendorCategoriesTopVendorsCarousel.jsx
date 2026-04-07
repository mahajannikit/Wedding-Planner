/* eslint-disable indent */
/* eslint-disable no-nested-ternary */
// import { Box, Container, Stack, Typography, useMediaQuery } from "@mui/material";
// import StyledText from "@src/components/Global/Mui/StyledText";
// import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
// import React, { useCallback, useMemo, useRef } from "react";
// import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
// import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
// import ReadMore from "@src/components/Global/Mui/ReadMore";
// // import StyledPara from "@src/components/Global/Mui/StyledPara";

// import { COLORS } from "@src/lib/constants/colors";
// import { styles } from "./allVendorCategoriesTopVendors.styles";
// import VendorCard from "../../VendorCard/VendorCard";

// function AllVendorCategoriesTopVendorsCarousel({
//   title,
//   subTitle,
//   budgetWedding = false,
//   highlightText,
//   vendorCategoryId,
//   allVendors = [],
//   topVendors = [],
//   ...props
// }) {
//   const swiperRef = useRef(null);
//   const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
//   const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

//   const carouselParams = {
//     breakpoints: {
//       [BREAKPOINTS.XS]: {
//         spaceBetween: 16,
//       },
//       [BREAKPOINTS.S]: {
//         spaceBetween: 16,
//       },
//       [BREAKPOINTS.M]: {
//         spaceBetween: 16,
//       },
//       [BREAKPOINTS.L]: {
//         spaceBetween: 24,
//       },
//     },
//     mousewheel: { forceToAxis: true },
//     pagination: {
//       clickable: true,
//     },
//   };

//   const setSwiper = useCallback((swiper) => {
//     swiperRef.current = swiper;
//   }, []);

//   const currentCategoryVendor = useMemo(() => {
//     if (topVendors.length) {
//       return topVendors;
//     }
//     return vendorCategoryId
//       ? allVendors.filter((item) => item.category === vendorCategoryId)
//       : allVendors;
//   }, [allVendors, topVendors, vendorCategoryId]);

//   return (
//     <SectionWrapper {...props}>
//       <Container>
//         <Stack direction="row" alignItems="center" spacing={2} css={globalStyles.headingWrapper}>
//           <StyledText
//             variant="h2"
//             title={title}
//             highlights={[
//               {
//                 text: highlightText || " ",
//                 props: {
//                   as: "span",
//                   variant: "h2",
//                 },
//               },
//             ]}
//           />
//           {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="Right Arrow" />}
//         </Stack>
//         <ReadMore opacity="0.5" maxCharacterCount={isMdUp ? 200 : 100}>
//           {subTitle}
//         </ReadMore>

//         <Box css={styles.carouselWrapper}>
//           {currentCategoryVendor.length > 0 ? (
//             <CarouselDynamic
//               params={carouselParams}
//               shortSwipes
//               containerClassName="carousel-container"
//               itemClassName="carousel-item"
//               getSwiper={setSwiper}
//             >
//               {currentCategoryVendor.map((slide) => (
//                 <VendorCard key={slide.id} vendorData={slide} fromBudgetWedding={budgetWedding} />
//               ))}
//             </CarouselDynamic>
//           ) : (
//             <Typography variant="h5" color={COLORS.LIGHT.GRAY_70}>
//               Currently, there are no vendors available in this category. Please explore other
//               categories or check back soon as we continuously update our listings!
//             </Typography>
//           )}
//         </Box>
//       </Container>
//     </SectionWrapper>
//   );
// }

// export default AllVendorCategoriesTopVendorsCarousel;

import React, { useCallback, useMemo, useRef, useState } from "react";
import { Box, Container, Stack, Typography, Button, useMediaQuery } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import { COLORS } from "@src/lib/constants/colors";
import { styles } from "./allVendorCategoriesTopVendors.styles";
import VendorCard from "../../VendorCard/VendorCard";

function AllVendorCategoriesTopVendorsCarousel({
  title,
  subTitle,
  budgetWedding = false,
  highlightText,
  vendorCategoryId,
  allVendors = [],
  topVendors = [],
  ...props
}) {
  const swiperRef = useRef(null);
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const [visibleCount, setVisibleCount] = useState(10); // Number of vendors to show initially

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

  const currentCategoryVendor = useMemo(() => {
    const vendors = topVendors.length
      ? topVendors
      : vendorCategoryId
      ? allVendors?.filter((item) => item.category === vendorCategoryId) || []
      : allVendors;
    return vendors.slice(0, visibleCount); // Limit the visible vendors
  }, [allVendors, topVendors, vendorCategoryId, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10); // Increase the number of visible vendors
  };

  return (
    <SectionWrapper {...props}>
      <Container>
        <Stack direction="row" alignItems="center" spacing={2} css={globalStyles.headingWrapper}>
          <StyledText
            variant="h2"
            title={title}
            highlights={[
              {
                text: highlightText || " ",
                props: {
                  as: "span",
                  variant: "h2",
                },
              },
            ]}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="Right Arrow" />}
        </Stack>
        <ReadMore opacity="0.5" maxCharacterCount={isMdUp ? 200 : 100}>
          {subTitle}
        </ReadMore>

        <Box css={styles.carouselWrapper}>
          {currentCategoryVendor.length > 0 ? (
            <>
              <CarouselDynamic
                params={carouselParams}
                shortSwipes
                containerClassName="carousel-container"
                itemClassName="carousel-item"
                getSwiper={setSwiper}
              >
                {currentCategoryVendor.map((slide) => (
                  <VendorCard key={slide.id} vendorData={slide} fromBudgetWedding={budgetWedding} />
                ))}
              </CarouselDynamic>
              {currentCategoryVendor.length < allVendors.length && (
                <Box textAlign="center" marginTop={3}>
                  <Button variant="contained" color="primary" onClick={handleLoadMore}>
                    View More
                  </Button>
                </Box>
              )}
            </>
          ) : (
            <Typography variant="h5" color={COLORS.LIGHT.GRAY_70}>
              Currently, there are no vendors available in this category. Please explore other
              categories or check back soon as we continuously update our listings!
            </Typography>
          )}
        </Box>
      </Container>
    </SectionWrapper>
  );
}

export default AllVendorCategoriesTopVendorsCarousel;
