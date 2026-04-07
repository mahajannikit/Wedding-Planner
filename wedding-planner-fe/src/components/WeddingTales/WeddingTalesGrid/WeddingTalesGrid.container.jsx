import { Box } from "@mui/material";
import ListingActionBar from "@src/components/Global/ListingActionBar/ListingActionBar";
import { SORTBY } from "@src/lib/constants/filters.constants";
import {
  selectCities,
  selectWeddingCultures,
  selectWeddingThemes,
} from "@src/store/slices/siteGlobals";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import { useSelector } from "react-redux";
import WeddingTalesGrid from "./WeddingTalesGrid";

function WeddingTalesGridContainer(props) {
  const { weddingCulture, weddingTheme, city, openFilterDrawer, toggleDrawerOpen } = props;
  const cities = useSelector(selectCities);
  const weddingThemes = useSelector(selectWeddingThemes);
  const weddingCultures = useSelector(selectWeddingCultures);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState(SORTBY.CREATED_AT);

  const [filters, setFilters] = useState(() => {
    if (city || weddingCulture || weddingTheme) {
      const obj = {};

      if (city?._id) {
        obj.weddingCities = [city._id];
      }
      if (weddingCulture?._id) {
        obj.weddingCultures = [weddingCulture._id];
      }
      if (weddingTheme?._id) {
        obj.weddingThemes = [weddingTheme._id];
      }
      return obj;
    }
    return {};
  });

  const filterData = useMemo(() => {
    const data = [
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
        label: "Select Cities",
        keyName: "weddingCities",
        type: "autocomplete",
        options: cities?.map((item) => ({
          label: item?.name,
          value: item?._id,
          id: item?._id,
        })),
      },
    ];
    return data;
  }, [cities, weddingCultures, weddingThemes]);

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
        toggleDrawerOpen={toggleDrawerOpen}
        isDrawerOpen={openFilterDrawer}
        appliedFilter={filters}
        filterData={filterData}
        handleApplyFilters={handleApplyFilters}
        sortBy={sortBy}
        sortByHandler={handleSortByChange}
      />
      <WeddingTalesGrid query={query} appliedFilter={filters} sortBy={sortBy} {...props} />
    </Box>
  );
}

export default React.memo(WeddingTalesGridContainer);
