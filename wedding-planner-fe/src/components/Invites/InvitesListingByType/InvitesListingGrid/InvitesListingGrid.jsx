import { Container, Grid, Pagination, Stack, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { generateRandomKey } from "@src/utils/generate.utils";
import React, { useEffect, useState } from "react";
import { useGetAllInvites } from "@src/services/api/invites.service";
import Loading from "@src/components/Global/Loading/Loading";
import InviteCard from "../../InviteCard/InviteCard";
import { styles } from "./invitesListingGrid.styles";

function InvitesListingGrid({ query, sortBy, appliedFilter, invites, totalCount }) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const [pageMount, setPageMount] = useState(true);
  const { data: allInvitesData, isFetching: allReviewLoading } = useGetAllInvites(
    {
      limit: itemsPerPage,
      page,
      sortOn: sortBy,
    },
    {
      ...appliedFilter,
      searchTerm: query,
    },
    {
      data: invites,
      totalCount,
    }
  );
  useEffect(() => {
    if (!allReviewLoading && page >= 1 && !pageMount) {
      // const halfScreenHeight = (window.innerHeight / 3) * 2;
      window.scrollTo(0, 0);
    }
  }, [page, allReviewLoading, pageMount]);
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
          {allInvitesData.data.map((invite) => (
            <Grid item xs={12} sm={6} md={4} key={generateRandomKey(invite._id)}>
              <InviteCard {...invite} customWrapperStyles={styles.inviteCard} />
            </Grid>
          ))}
        </Grid>

        {(allInvitesData.totalCount === 0 || allInvitesData.totalCount) === undefined && (
          <Typography variant="h5" textAlign="center">
            No invites available right now. Please check back soon!
          </Typography>
        )}
        {allInvitesData.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allInvitesData?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              // css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allReviewLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default InvitesListingGrid;
