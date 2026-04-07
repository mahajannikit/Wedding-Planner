import { Container, Grid, Pagination, Stack } from "@mui/material";
import Loading from "@src/components/Global/Loading/Loading";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import VendorCard from "@src/components/Vendor/VendorCard/VendorCard";
import { SectionWrapper } from "@src/theme/Global.styles";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useEffect, useMemo, useState } from "react";
import { useGetAllWishlist } from "@src/services/api/wishlistService";
import { styles } from "../myWishlist.styles";

function VendorWishlistTab({ vendorData }) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const [pageMount, setPageMount] = useState(true);

  const queryParams = useMemo(
    () => ({
      limit: itemsPerPage,
      itemType: "vendor",
      page,
    }),
    [itemsPerPage, page]
  );
  const { data: allWishlistData, isFetching: allWishlistDataLoading } = useGetAllWishlist({
    params: {
      ...queryParams,
    },
    initialData: {
      data: vendorData?.data,
      totalCount: vendorData?.totalCount,
    },
  });
  const handlePagination = (event, value) => {
    if (pageMount) {
      setPageMount(false);
    }
    setPage(value);
  };
  useEffect(() => {
    if (!allWishlistDataLoading && page >= 1 && !pageMount) {
      // const halfScreenHeight = (window.innerHeight / 3) * 2;
      window.scrollTo(0, 0);
    }
  }, [page, allWishlistDataLoading, pageMount]);
  return (
    <SectionWrapper pt="32px !important">
      <Container>
        <Grid container spacing={3}>
          {(allWishlistData?.data || []).map((wishlistedData) => (
            <Grid item xs={12} md={6} lg={4} key={generateRandomKey(wishlistedData)}>
              <VendorCard
                vendorData={wishlistedData?.vendorData}
                customWrapperStyles={styles.vendorCard}
                fromWishlist
              />
            </Grid>
          ))}
        </Grid>
        {(allWishlistData?.totalCount === 0 || allWishlistData?.totalCount === undefined) && (
          <StyledPara variant="h5" textAlign="center">
            Currently, You have not wishlisted any vendor.
          </StyledPara>
        )}
        {allWishlistData?.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allWishlistData?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allWishlistDataLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default VendorWishlistTab;
