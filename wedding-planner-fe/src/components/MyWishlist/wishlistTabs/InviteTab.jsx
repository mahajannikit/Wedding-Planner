import { Container, Grid, Pagination, Stack } from "@mui/material";
import Loading from "@src/components/Global/Loading/Loading";
import InviteCard from "@src/components/Invites/InviteCard/InviteCard";
import { useGetAllWishlist } from "@src/services/api/wishlistService";
import { SectionWrapper } from "@src/theme/Global.styles";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useEffect, useMemo, useState } from "react";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { styles } from "../myWishlist.styles";

function WeddingInvitesWishlistTab({ inviteData }) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const [pageMount, setPageMount] = useState(true);
  const queryParams = useMemo(
    () => ({
      limit: itemsPerPage,
      itemType: "invite",
      page,
    }),
    [itemsPerPage, page]
  );
  const { data: allWishlistData, isFetching: allWishlistDataLoading } = useGetAllWishlist({
    params: {
      ...queryParams,
    },
    initialData: {
      data: inviteData?.data,
      totalCount: inviteData?.totalCount,
    },
  });
  useEffect(() => {
    if (!allWishlistDataLoading && page >= 1 && !pageMount) {
      // const halfScreenHeight = (window.innerHeight / 3) * 2;
      window.scrollTo(0, 0);
    }
  }, [page, allWishlistDataLoading, pageMount]);
  //   @Handlers:
  const handlePagination = (event, value) => {
    if (pageMount) {
      setPageMount(false);
    }
    setPage(value);
  };
  return (
    <SectionWrapper>
      <Container>
        <Grid container spacing={3}>
          {allWishlistData?.data.map((invite) => (
            <Grid item xs={12} sm={6} md={4} key={generateRandomKey(invite._id)}>
              <InviteCard
                {...invite?.inviteData}
                customWrapperStyles={styles.inviteCard}
                fromWishlist
              />
            </Grid>
          ))}
        </Grid>

        {(allWishlistData?.totalCount === 0 || allWishlistData?.totalCount === undefined) && (
          <StyledPara variant="h5" textAlign="center">
            Currently, You have not wishlisted any invite card.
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

export default WeddingInvitesWishlistTab;
