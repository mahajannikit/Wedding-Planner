import { Box, Container, Grid, Pagination, Stack, useMediaQuery } from "@mui/material";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import VendorCard from "@src/components/Vendor/VendorCard/VendorCard";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useGetAllVendorsByBudget } from "@src/services/api/users.service";
import { useMemo, useRef, useState } from "react";
import { SORTBY } from "@src/lib/constants/filters.constants";
import { useRouter } from "next/router";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import Loading from "@src/components/Global/Loading/Loading";

import { styles } from "./budgetWeddingMainSection.styles";

function BudgetWeddingListingSection({
  title,
  highlightText,
  subTitle,
  vendorData,
  categoryName,
  ...props
}) {
  const { query } = useRouter();
  const { budget } = query;
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));

  // Reference for the title container
  const titleRef = useRef(null);

  const queryParams = useMemo(
    () => ({
      limit: itemsPerPage,
      sortOn: SORTBY.PRICE,
      sort: -1,
      page,
    }),
    [itemsPerPage, page]
  );

  const { data: allVendorsData, isFetching: allVendorsLoading } = useGetAllVendorsByBudget(
    {
      ...queryParams,
    },
    {
      ...{
        category: categoryName,
        budget,
      },
    },
    {
      data: vendorData?.data || [],
      totalCount: vendorData?.totalCount || 0,
    }
  );

  // const handlePagination = (event, value) => {
  //   setPage(value);
  //   titleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  // };
  const handlePagination = (event, value) => {
    setPage(value);
    const element = titleRef.current;

    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  return (
    <SectionWrapper {...props}>
      <Container>
        <Stack
          ref={titleRef}
          direction="row"
          alignItems="center"
          spacing={2}
          css={globalStyles.headingWrapper}
        >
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

        <Box css={styles.wrapper}>
          <Grid container spacing={3}>
            {(allVendorsData?.data || []).map((vendor) => (
              <Grid item xs={12} md={6} lg={4} key={generateRandomKey(vendor)}>
                <VendorCard
                  vendorData={vendor}
                  customWrapperStyles={styles.vendorCard}
                  fromBudgetWedding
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
        </Box>
      </Container>
    </SectionWrapper>
  );
}

export default BudgetWeddingListingSection;
