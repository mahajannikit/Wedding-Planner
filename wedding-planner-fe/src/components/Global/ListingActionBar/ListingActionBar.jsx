/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import { Search, Tune } from "@mui/icons-material";
import {
  Badge,
  Button,
  Container,
  Divider,
  MenuItem,
  Stack,
  styled,
  TextField,
  useMediaQuery,
} from "@mui/material";
import { HeaderWrapper } from "@src/theme/Global.styles";
import React, { useState } from "react";
import { SORTBY } from "@src/lib/constants/filters.constants";

import { styles } from "./listingActionBar.styles";
import ListingFilterDrawer from "./ListingFilterDrawer";
import StyledPara from "../Mui/StyledPara";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: 0,
    top: 10,
    border: `2px solid ${theme.palette.background.paper}`,
    height: "23px",
    padding: "6px",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
}));

function ListingActionBar({
  searchTerm,
  setSearchTerm,
  isDrawerOpen = false,
  toggleDrawerOpen = () => {},
  appliedFilter = {},
  filterData = [],
  handleApplyFilters = () => {},
  sortBy = SORTBY.CREATED_AT,
  sortByHandler = () => {},
  hideDivider = false,
  hideFilters = false,
  hideSearch = false,
  forVendorListing = false,
  handleStateSelection = () => {},
  ...props
}) {
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const sortingOptions = forVendorListing
    ? [
        {
          label: "Newest",
          value: SORTBY.CREATED_AT,
        },
        {
          label: "Popularity",
          value: SORTBY.VIEWS,
        },
        {
          label: "Ratings",
          value: SORTBY.RATING,
        },
        {
          label: "Price: Low to High",
          value: SORTBY.PRICE,
        },
      ]
    : [
        {
          label: "Newest",
          value: SORTBY.CREATED_AT,
        },
        {
          label: "Popularity",
          value: SORTBY.VIEWS,
        },
      ];

  const toggleDrawer = (open) => (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }
    setDrawerOpen(open);
    toggleDrawerOpen(open);
  };

  return (
    <>
      {!hideDivider && (
        <Container css={styles.dividerWrapper}>
          <Divider />
        </Container>
      )}
      <HeaderWrapper {...props} css={styles.sectionWrapper}>
        <Container>
          {!isMdUp && !hideFilters && !hideSearch && (
            <TextField
              css={styles.searchTextField}
              label="Search by keyword"
              variant="filled"
              type="text"
              name="searchKeyword"
              InputProps={{
                endAdornment: <Search />,
              }}
              value={searchTerm}
              onChange={(e) => setSearchTerm && setSearchTerm(e.target.value.trim())}
            />
          )}
          <Stack
            direction="row"
            mt={isMdUp ? 0 : hideFilters && hideSearch ? 0 : 3}
            spacing={{ xs: 2, md: 0 }}
          >
            {(!hideSearch || !hideDivider) && (
              <Stack direction="row" alignItems="center" spacing={2} flex={1}>
                {(isMdUp || hideFilters) && !hideSearch && (
                  <TextField
                    css={styles.searchTextField}
                    label="Search by keyword"
                    variant="filled"
                    type="text"
                    name="searchKeyword"
                    InputProps={{
                      endAdornment: <Search />,
                    }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm && setSearchTerm(e.target.value.trim())}
                  />
                )}

                {!hideFilters && (
                  <>
                    {isMdUp && <Divider orientation="vertical" />}
                    <StyledBadge
                      badgeContent={
                        Object.keys(appliedFilter)?.length && (
                          <StyledPara variant="p6">
                            {Object.keys(appliedFilter)?.length || 0}
                          </StyledPara>
                        )
                      }
                      color="secondary"
                    >
                      <Button variant="contained" endIcon={<Tune />} onClick={toggleDrawer(true)}>
                        Filters
                      </Button>
                    </StyledBadge>
                  </>
                )}
              </Stack>
            )}

            <Stack
              direction="row"
              justifyContent={hideSearch && hideDivider ? "flex-start" : "flex-end"}
              alignItems="center"
              flex={1}
              spacing={2}
            >
              <TextField
                css={styles.sortByTextField}
                select
                label="Sort By"
                name="sortBy"
                value={sortBy}
                onChange={sortByHandler}
              >
                {sortingOptions.map((item) => (
                  <MenuItem key={item.label} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </TextField>
              {/* <Divider orientation="vertical" />
              <ButtonGroup variant="contained">
                <Button>
                  <Apps />
                </Button>
                <Button variant="outlined">
                  <FormatListBulleted />
                </Button>
              </ButtonGroup> */}
            </Stack>
          </Stack>
          {(drawerOpen || isDrawerOpen) && (
            <ListingFilterDrawer
              appliedFilter={appliedFilter}
              filterData={filterData}
              handleApplyFilters={handleApplyFilters}
              drawerOpen={drawerOpen || isDrawerOpen}
              toggleDrawer={toggleDrawer}
              handleStateSelection={handleStateSelection}
            />
          )}
        </Container>
      </HeaderWrapper>
    </>
  );
}

export default React.memo(ListingActionBar);
