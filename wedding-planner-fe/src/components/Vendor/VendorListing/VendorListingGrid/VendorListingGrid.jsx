import { Container, Grid, Pagination, Stack } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import React, { useMemo, useState, useEffect } from "react";
import { generateRandomKey } from "@src/utils/generate.utils";

import { useCategoriesAndSubCategories } from "@src/hooks/useCategory";
import { useGetAllVendors } from "@src/services/api/users.service";
import Loading from "@src/components/Global/Loading/Loading";
import { SORTBY } from "@src/lib/constants/filters.constants";
import StyledPara from "@src/components/Global/Mui/StyledPara";

import VendorCard from "../../VendorCard/VendorCard";
import { styles } from "./vendorListingGrid.styles";

function VendorListingGrid({
  query,
  filters,
  vendorCategory,
  vendorSubCategory,
  vendors,
  totalCount,
  sortBy,
  fromBudgetWedding = false,
}) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);

  useEffect(() => {
    // Scroll to the top whenever the page changes
    // window.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  }, [page]);

  const { mainCategoryData, subCategoryData } = useCategoriesAndSubCategories(
    vendorCategory,
    vendorSubCategory
  );

  const reqBody = useMemo(() => {
    const requestBody = {
      activeStatus: "active",
      isSubscriptionActive: true,
    };

    if (mainCategoryData && !subCategoryData?.id) {
      requestBody.categories = [mainCategoryData._id];
    }

    if (subCategoryData?.id || filters?.subCategories?.length > 0) {
      requestBody.subCategories = [subCategoryData.id, ...(filters?.subCategories || [])];
    }

    if (filters?.cities?.length > 0) {
      requestBody.cities = [...filters.cities];
    }
    if (filters?.states?.length > 0) {
      requestBody.states = [...filters.states];
    }

    if (filters?.rating) {
      requestBody.rating = filters.rating;
    }

    if (filters?.reviewsCount) {
      requestBody.reviewsCount = filters.reviewsCount;
    }
    if (filters?.categories) {
      requestBody.categories = filters?.categories;
    }
    if (filters?.range) {
      requestBody.range = filters?.range;
    }

    return requestBody;
  }, [filters, mainCategoryData, subCategoryData?.id]);

  const queryParams = useMemo(
    () => ({
      limit: itemsPerPage,
      searchTerm: query,
      sortOn: sortBy,
      ...(sortBy === SORTBY.PRICE ? { sort: 1 } : {}),
      page,
    }),
    [itemsPerPage, query, sortBy, page]
  );

  const { data: allVendorsData, isFetching: allVendorsLoading } = useGetAllVendors(
    {
      ...queryParams,
    },
    {
      ...reqBody,
    },
    {
      data: vendors,
      totalCount: totalCount || 0,
    }
  );

  const handlePagination = (event, value) => {
    setPage(value);
  };

  return (
    <SectionWrapper pt="32px !important">
      <Container>
        <Grid container spacing={3}>
          {(allVendorsData?.data || []).map((vendor) => (
            <Grid item xs={12} md={6} lg={4} key={generateRandomKey(vendor)}>
              <VendorCard
                vendorData={vendor}
                customWrapperStyles={styles.vendorCard}
                fromBudgetWedding={fromBudgetWedding}
              />
            </Grid>
          ))}
        </Grid>
        {(allVendorsData?.totalCount === 0 || allVendorsData?.totalCount === undefined) && (
          <StyledPara variant="h5" textAlign="center">
            Currently, there are no vendors available in this category. Please explore other
            categories or check back soon as we continuously update our listings!
          </StyledPara>
        )}
        {allVendorsData?.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allVendorsData?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allVendorsLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default React.memo(VendorListingGrid);
