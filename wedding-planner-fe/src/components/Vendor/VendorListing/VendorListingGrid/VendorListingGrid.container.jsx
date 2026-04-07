/* eslint-disable react-hooks/exhaustive-deps */
import { Box } from "@mui/material";
import ListingActionBar from "@src/components/Global/ListingActionBar/ListingActionBar";
import { selectCities, selectStates } from "@src/store/slices/siteGlobals";
import { useSelector } from "react-redux";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SORTBY } from "@src/lib/constants/filters.constants";
import { useCategoriesAndSubCategories } from "@src/hooks/useCategory";
import { debounce } from "lodash";

import { useRouter } from "next/router";
import VendorListingGrid from "./VendorListingGrid";

function VendorListingGridContainer(props) {
  const router = useRouter();
  const [selectedState, setSelectedState] = useState([]);

  const { cityName, stateName } = router.query;
  const { vendorCategory, vendorSubCategory, openFilterDrawer, toggleDrawerOpen } = props;

  const { subCategoryOfSelectedMainCategory } = useCategoriesAndSubCategories(
    vendorCategory,
    vendorSubCategory
  );

  const cities = useSelector(selectCities);
  const states = useSelector(selectStates);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState(SORTBY.CREATED_AT);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  const debouncedSearch = useCallback(debounce(setQuery, 300), []);

  useEffect(() => {
    if (cityName && Array.isArray(cities)) {
      const filterCity = cities.filter(
        (cite) => cite.name.toLowerCase() === cityName.toLowerCase()
      );

      // Log the result of city filtering
      if (filterCity.length > 0) {
        setFilters((prev) => {
          const newState = { ...prev, cities: [filterCity[0]._id] };
          return newState;
        });
      } else {
        // eslint-disable-next-line no-console
        console.log("No matching city found");
      }
    }

    if (stateName && Array.isArray(states)) {
      const filterState = states.filter(
        (state) => state.name.toLowerCase() === stateName.toLowerCase()
      );

      if (filterState.length > 0) {
        setFilters((prev) => {
          const newState = { ...prev, states: [filterState[0]._id] };
          return newState;
        });
        setSelectedState(filterState[0]._id);
      }
    }
  }, [cityName, stateName, cities, states]);

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  useEffect(() => {
    setSelectedState([]);
  }, [openFilterDrawer]);

  const filteredCities = useMemo(() => {
    if (selectedState) {
      return cities?.filter(
        (city) => {
          const stateId = Array.isArray(city?.state)
            ? city?.state?.[0]?._id || ""
            : city?.state?._id || city?.stateId || "";
          return selectedState && selectedState.includes(stateId);
        }
      );
    }
    return [];
  }, [filters, cities, selectedState]);

  const filterData = useMemo(() => {
    const data = [
      {
        label: "Select SubCategory",
        keyName: "subCategories",
        type: "autocomplete",
        options:
          subCategoryOfSelectedMainCategory?.map((item) => ({
            label: item?.label,
            value: item?.id,
            id: item?.id,
          })) || [], // fallback to empty array if undefined
      },
      {
        label: "Select States",
        keyName: "states",
        type: "autocomplete",
        options:
          states?.map((item) => ({
            label: item?.name,
            value: item?._id,
            id: item?._id,
          })) || [], // fallback to empty array if undefined
      },
      {
        label: "Select Cities",
        keyName: "cities",
        type: "autocomplete",
        options:
          filteredCities?.map((item) => ({
            label: item?.name,
            value: item?._id,
            id: item?._id,
          })) || [],
      },
      {
        label: "Rating",
        keyName: "rating",
        type: "radio",
        options: [
          { label: "Rated 2+", value: 2, id: 2 },
          { label: "Rated 3+", value: 3, id: 3 },
          { label: "Rated 3.5+", value: 3.5, id: 3.5 },
          { label: "Rated 4+", value: 4, id: 4 },
          { label: "Rated 4.5+", value: 4.5, id: 4.5 },
        ],
      },
      {
        label: "Review Count",
        keyName: "reviewsCount",
        type: "radio",
        options: [
          { label: "5+ reviews", value: 5, id: 5 },
          { label: "10+ reviews", value: 10, id: 10 },
          { label: "25+ reviews", value: 25, id: 25 },
          { label: "50+ reviews", value: 50, id: 50 },
          { label: "100+ reviews", value: 100, id: 100 },
        ],
      },
    ];
    return data;
  }, [filteredCities, states, subCategoryOfSelectedMainCategory]);

  // @ Handlers:

  const handleStateSelection = (stateArray) => {
    setSelectedState(stateArray);
  };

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
        forVendorListing
        handleStateSelection={handleStateSelection}
      />
      <VendorListingGrid filters={filters} query={query} sortBy={sortBy} {...props} />
    </Box>
  );
}

export default VendorListingGridContainer;
