import ListingActionBar from "@src/components/Global/ListingActionBar/ListingActionBar";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";
import { SORTBY } from "@src/lib/constants/filters.constants";
import { debounce } from "lodash";
import { Box } from "@mui/material";
import { useSelector } from "react-redux";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import InvitesListingGrid from "./InvitesListingGrid";

function InvitesListingGridContainer(props) {
  const { inviteType } = props;
  const { weddingCultures, weddingThemes } = useSelector(selectSiteGlobals);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState(SORTBY.CREATED_AT);

  const [filters, setFilters] = useState(() => {
    if (inviteType) {
      return {
        inviteTypes: [inviteType],
      };
    }
    return {};
  });

  const filterData = useMemo(() => {
    const data = [
      {
        label: "Select Invite Type",
        keyName: "inviteTypes",
        type: "autocomplete",
        options: [
          {
            label: "Wedding card",
            value: INVITES_TYPE.WEDDING_CARD,
            id: INVITES_TYPE.WEDDING_CARD,
          },
          {
            label: "Save the date",
            value: INVITES_TYPE.SAVE_THE_DATE,
            id: INVITES_TYPE.SAVE_THE_DATE,
          },
          {
            label: "Video card",
            value: INVITES_TYPE.VIDEO_CARD,
            id: INVITES_TYPE.VIDEO_CARD,
          },
        ],
      },
      {
        label: "Select Wedding Themes",
        keyName: "weddingThemes",
        type: "autocomplete",
        options: weddingThemes?.map((item) => ({
          label: item?.categoryName,
          value: item?._id,
          id: item?._id,
        })),
      },
      {
        label: "Select Wedding Cultures",
        keyName: "weddingCultures",
        type: "autocomplete",
        options: weddingCultures?.map((item) => ({
          label: item?.categoryName,
          value: item?._id,
          id: item?._id,
        })),
      },
      {
        label: "Select Price Range",
        keyName: "price",
        type: "range",
        range: {
          max: 10000,
          min: 100,
        },
      },
    ];
    return data;
  }, [weddingCultures, weddingThemes]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(setQuery, 300), []);

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  // @ Handlers:
  const handleApplyFilters = (filterVal) => {
    setFilters(filterVal);
  };

  const handleSortByChange = (event) => {
    event.stopPropagation();
    setSortBy(event.target.value);
  };

  return (
    <Box position="relative">
      <ListingActionBar
        setSearchTerm={setSearchTerm}
        searchTerm={searchTerm}
        appliedFilter={filters}
        filterData={filterData}
        handleApplyFilters={handleApplyFilters}
        sortBy={sortBy}
        sortByHandler={handleSortByChange}
      />
      <InvitesListingGrid query={query} appliedFilter={filters} sortBy={sortBy} {...props} />
    </Box>
  );
}

export default InvitesListingGridContainer;
