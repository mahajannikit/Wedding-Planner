import { useCallback, useEffect, useState } from "react";
import { Box } from "@mui/material";
import ListingActionBar from "@src/components/Global/ListingActionBar/ListingActionBar";
import { debounce } from "lodash";
import { SORTBY } from "@src/lib/constants/filters.constants";
import GalleryImageList from "../GalleryImageList/GalleryImageList";
import GalleryAllTagsCarousel from "../GalleryAllTagsCarousel/GalleryAllTagsCarousel";

function GalleryImageListContainer(props) {
  const { tags, assetsTotalCount = 0, tagDetails } = props;
  const [sortBy, setSortBy] = useState(SORTBY.CREATED_AT);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce(setQuery, 300), []);
  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  const handleSortByChange = (event) => {
    event.stopPropagation();
    setSortBy(event.target.value);
  };

  return (
    <Box position="relative">
      <ListingActionBar
        hideDivider
        hideFilters
        // hideSearch
        sortBy={sortBy}
        sortByHandler={handleSortByChange}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <GalleryAllTagsCarousel
        tags={tags}
        query={query}
        assetsTotalCount={assetsTotalCount}
        selectedTagDetails={tagDetails}
      />
      <GalleryImageList sortBy={sortBy} {...props} />
    </Box>
  );
}

export default GalleryImageListContainer;
