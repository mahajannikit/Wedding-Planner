import { Box } from "@mui/material";
import React, { useCallback, useEffect, useState } from "react";
import ListingActionBar from "@src/components/Global/ListingActionBar/ListingActionBar";
import { SORTBY } from "@src/lib/constants/filters.constants";
import { debounce } from "lodash";

import LatestBlogsGrid from "./LatestBlogsGrid";

function LatestBlogsGridContainer(props) {
  const [sortBy, setSortBy] = useState(SORTBY.CREATED_AT);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  const handleSortByChange = (event) => {
    event.stopPropagation();
    setSortBy(event.target.value);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(setQuery, 300), []);

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  return (
    <Box position="relative">
      <ListingActionBar
        setSearchTerm={setSearchTerm}
        searchTerm={searchTerm}
        sortBy={sortBy}
        sortByHandler={handleSortByChange}
        hideDivider
        hideFilters
        hideSearch
      />
      <LatestBlogsGrid query={query} sortBy={sortBy} {...props} />
    </Box>
  );
}

export default React.memo(LatestBlogsGridContainer);
