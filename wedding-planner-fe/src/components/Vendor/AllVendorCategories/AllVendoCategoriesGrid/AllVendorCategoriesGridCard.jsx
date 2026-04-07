/* eslint-disable indent */
import { Button, Collapse, Grid, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import Link from "next/link";
import { ROUTES } from "@src/lib/constants/routes";
import CategoryCard from "@src/components/Global/Card/CategoryCard/CategoryCard";
import { useRouter } from "next/router";

import { styles } from "./allVendorCategoriesGrid.styles";

function AllVendorCategoriesGridCard({ slide }) {
  const [isSubCategoryOpen, setIsSubCategoryOpen] = useState(false);
  const router = useRouter();
  const redirectToPage = (href) => {
    router.push(href);
  };

  return (
    <Grid key={slide.id} item xs={12} sm={6}>
      <CategoryCard
        isSubCategoryOpen={isSubCategoryOpen}
        src={slide.thumbnail}
        title={slide.label}
        openSubCat={
          slide?.subCategory
            ? (e) => {
                e.stopPropagation();
                setIsSubCategoryOpen((prev) => !prev);
              }
            : null
        }
      />
      <Collapse in={isSubCategoryOpen} timeout="auto" unmountOnExit>
        <Stack direction="column" p={2}>
          <Typography
            variant="p5"
            fontWeight="bold"
            css={styles.listHeading}
            mb={2}
            component={Link}
            href={slide.href}
            textTransform="capitalize"
          >
            View all vendors
          </Typography>

          <Grid container spacing={1}>
            {slide?.subCategory?.map((item) => (
              <Grid item xs={12} sm={6} key={item.id} css={styles.listLinks}>
                <Button
                  variant="text"
                  css={styles.btn}
                  onClick={() => redirectToPage(`${ROUTES.VENDOR.INDEX}${item.subCategorySlug}`)}
                >
                  <Typography textTransform="capitalize" variant="p5">
                    {item.subCategoryName}
                  </Typography>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Collapse>
    </Grid>
  );
}

export default AllVendorCategoriesGridCard;
