import { useRouter } from "next/router";
import { Box, Container, Stack, useMediaQuery } from "@mui/material";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import React, { useMemo } from "react";
import { generateRandomKey } from "@src/utils/generate.utils";
import {
  capitalize,
  removeQueryParamsFromRelativeUrl,
  transformImagePath,
} from "@src/utils/commonFn";
import { useCategoriesAndSubCategories } from "@src/hooks/useCategory";
import { useSelector } from "react-redux";
import { selectCities } from "@src/store/slices/siteGlobals";
import CityLocationPin from "./CitiesLocationPin";

function VendorListingHeadingAndLocation({
  totalCount = 0,
  vendorCategory,
  vendorSubCategory,
  openFilterModal,
}) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const router = useRouter();
  const citiesData = useSelector(selectCities);
  const location = router.query?.cityName;
  const handleLocationClick = (href) => {
    router.push(href);
  };

  const cities = useMemo(
    () =>
      citiesData
        ?.filter((item) => item.isMetroCity)
        .map((item) => ({
          id: item._id,
          label: capitalize(item.name || ""),
          imageSrc: transformImagePath(item.thumbnail) || "/assets/images/city-placeholder.png",
          href: `${removeQueryParamsFromRelativeUrl(
            router.asPath
          )}?cityName=${item.name.toLowerCase()}`,
        })),
    [citiesData, router.asPath]
  );

  const { mainCategoryData, subCategoryData } = useCategoriesAndSubCategories(
    vendorCategory,
    vendorSubCategory
  );
  const title = useMemo(
    () =>
      `Discover ${totalCount || ""} Premier ${
        subCategoryData?.label || mainCategoryData?.categoryName || "Vendor"
      } Across ${location || "All Regions"}`.toLowerCase(),
    [location, mainCategoryData?.categoryName, subCategoryData?.label, totalCount]
  );

  const highlights = useMemo(() => {
    const temp = [];

    if (totalCount) {
      temp.push({
        text: totalCount || " ",
        props: {
          as: "span",
          variant: "h2",
        },
      });
    }

    if (subCategoryData?.label || mainCategoryData?.categoryName) {
      temp.push({
        text: (subCategoryData?.label || mainCategoryData?.categoryName || " ").toLowerCase(),
        props: {
          as: "span",
          variant: "h2",
        },
      });
    }
  }, [mainCategoryData?.categoryName, subCategoryData?.label, totalCount]);

  return (
    <SectionWrapper>
      <Container>
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="flex-start"
            gap={isSDown ? 1 : 2}
            width="100%"
            css={globalStyles.headingWrapper}
          >
            <StyledText
              variant="h2"
              textTransform="capitalize"
              title={title}
              textAlign="center"
              highlights={highlights}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>

          {(subCategoryData?.description || mainCategoryData?.description) && (
            <ReadMore maxCharacterCount={200} opacity="0.5">
              {subCategoryData?.description
                ? subCategoryData.description
                : mainCategoryData?.description}
            </ReadMore>
          )}
        </Box>

        <Stack direction="row" flexWrap="wrap" mt={3} gap={2} rowGap={4}>
          {cities.slice(0, 6).map((city) => (
            <CityLocationPin
              key={generateRandomKey(city.name)}
              {...city}
              handleClick={handleLocationClick}
            />
          ))}
          {cities.length > 6 && (
            <CityLocationPin
              handleClick={openFilterModal}
              onlyText={`+${citiesData.length - 6}`}
              label="&nbsp;"
            />
          )}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default VendorListingHeadingAndLocation;
