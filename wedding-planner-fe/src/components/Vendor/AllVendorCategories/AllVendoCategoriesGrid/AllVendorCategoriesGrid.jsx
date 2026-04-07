import { Button, Collapse, Container, Grid, Stack, useMediaQuery } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { transformImagePath } from "@src/utils/commonFn";
import { ROUTES } from "@src/lib/constants/routes";

import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { styles } from "./allVendorCategoriesGrid.styles";
import AllVendorCategoriesGridCard from "./AllVendorCategoriesGridCard";

function AllVendorCategoriesGrid() {
  const siteGlobals = useSelector(selectSiteGlobals);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const [expanded, setExpanded] = useState(false);
  const initialCount = isSDown ? 3 : 6;

  const handleToggle = () => {
    setExpanded((prev) => !prev);
  };

  const { categories } = useMemo(
    () => ({
      categories: siteGlobals?.vendorCategories?.map((item) => ({
        label: item.categoryName,
        id: item._id,
        href: `${ROUTES.VENDOR.INDEX}${item.categorySlug}`,
        thumbnail: item.thumbnail
          ? transformImagePath(item.thumbnail)
          : "/assets/errors/broken-image.png",
        subCategory: item.subCategory,
      })),
    }),
    [siteGlobals?.vendorCategories]
  );

  return (
    <SectionWrapper>
      <Container>
        <Stack direction="row" alignItems="center" spacing={1} css={globalStyles.headingWrapper}>
          <StyledText
            variant="h2"
            title="Surf through all vendor categories"
            textTransform="capitalize"
            highlights={[
              {
                text: "vendor categories",
                props: {
                  as: "span",
                  variant: "h2",
                },
              },
            ]}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="Right Arrow" />}
        </Stack>
        <StyledPara mt={1}>
          Luxury Meets Affordability. Plan a stunning wedding within your budget.
        </StyledPara>
        <Grid container spacing={2} css={styles.gridSection}>
          {categories.slice(0, initialCount).map((slide) => (
            <AllVendorCategoriesGridCard slide={slide} key={slide.id} />
          ))}
        </Grid>
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Grid container spacing={2} css={styles.gridSection}>
            {categories.slice(initialCount).map((slide) => (
              <AllVendorCategoriesGridCard slide={slide} key={slide.id} />
            ))}
          </Grid>
        </Collapse>
        <Stack mt={2} alignItems="center">
          {categories.length > initialCount && (
            <Button variant="contained" onClick={handleToggle} css={styles.arrowIconButton}>
              {expanded ? "Show Less" : "Show More"}
              {expanded ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </Button>
          )}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default AllVendorCategoriesGrid;
