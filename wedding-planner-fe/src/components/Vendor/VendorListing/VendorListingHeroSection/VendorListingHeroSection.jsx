/* eslint-disable jsx-a11y/anchor-is-valid */
import { Button, Stack } from "@mui/material";
import { useCategoriesAndSubCategories } from "@src/hooks/useCategory";
import HeroSection from "@src/components/Global/HeroSection/HeroSection";
import { generateRandomKey } from "@src/utils/generate.utils";
import StyledChip from "@src/components/Global/Mui/StyledChip";
import { ROUTES } from "@src/lib/constants/routes";
import { transformImagePath } from "@src/utils/commonFn";
import { useRouter } from "next/router";

import { styles } from "./vendorListingHeroSection.styles";

function VendorListingHeroSection({ vendorCategory, vendorSubCategory, openFilterModal }) {
  const router = useRouter();
  const subCategoryToVisible = 5;

  const {
    mainCategoryData: vendorCategoryData,
    subCategoryData,
    subCategoryOfSelectedMainCategory,
  } = useCategoriesAndSubCategories(vendorCategory, vendorSubCategory);

  const handleSubCategoryClick = (slug) => {
    router.push(`${ROUTES.VENDOR.INDEX}${slug}`);
  };

  return (
    <HeroSection
      bgImage={transformImagePath(
        subCategoryData?.banner ? subCategoryData.banner : vendorCategoryData?.banner
      )}
      title={`Discover the Best in ${
        subCategoryData?.label || vendorCategoryData?.categoryName
      } for Your Big Day`}
      titleHighlight={subCategoryData?.label || vendorCategoryData?.categoryName}
      subTitle={`Bringing Your Dream Wedding to Life with Premier ${vendorCategoryData?.categoryName?.toLowerCase()}`}
      caption={!subCategoryData?.label && "Refine Your Search: Explore SubCategories"}
    >
      {!subCategoryData?.label && subCategoryOfSelectedMainCategory && (
        <Stack
          direction="row"
          flexWrap="wrap"
          gap={2}
          alignItems="center"
          justifyContent="center"
          pt={2}
        >
          {subCategoryOfSelectedMainCategory?.slice(0, subCategoryToVisible)?.map((subCat) => (
            <StyledChip
              key={generateRandomKey(subCat?.label)}
              label={subCat?.label}
              onClickHandler={() => handleSubCategoryClick(subCat?.slug)}
            />
          ))}
          {subCategoryOfSelectedMainCategory?.length > subCategoryToVisible && (
            <Button
              variant="contained"
              size="small"
              css={styles.moreSubCatLink}
              onClick={openFilterModal}
            >
              +{subCategoryOfSelectedMainCategory.length - subCategoryToVisible}&nbsp;more
            </Button>
          )}
        </Stack>
      )}
    </HeroSection>
  );
}

export default VendorListingHeroSection;
