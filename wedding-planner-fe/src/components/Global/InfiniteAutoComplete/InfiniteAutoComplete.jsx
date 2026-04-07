import React, { useState, useEffect, useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Autocomplete, TextField } from "@mui/material";
import { debounce } from "lodash";
import { capitalize } from "@src/utils/commonFn";

function InfiniteAutocomplete({
  queryKey,
  initialData,
  fetchDataFunction,
  isMulti = false,
  dataNameKey = "label",
  handleChange,
  handleBlur,
  valueGetter,
  label,
  error,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch } = useInfiniteQuery({
    queryKey: [queryKey, searchTerm],
    queryFn: ({ pageParam }) => fetchDataFunction(pageParam, searchTerm),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const pagesFetched = allPages.reduce((total, page) => total + page.data.length, 0);
      if (pagesFetched < lastPage.totalCount) {
        return allPages.length + 1;
      }
      return undefined;
    },
    initialData,
  });

  const handleScroll = (event) => {
    const listboxNode = event.currentTarget;
    if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }
  };

  const handleInputChange = debounce((event) => {
    event.stopPropagation();
    setSearchTerm(event.target.value);
  }, 300);

  // Flatten the pages of reviews into a single array
  const allData = useMemo(() => data?.pages.flatMap((page) => page.data) || [], [data?.pages]);

  useEffect(() => {
    refetch();
  }, [searchTerm, refetch]);

  return (
    <Autocomplete
      multiple={isMulti}
      fullWidth
      id="infinite-autocomplete"
      options={allData || []}
      getOptionLabel={(option) => capitalize(option[dataNameKey])}
      onChange={handleChange}
      onBlur={handleBlur}
      value={valueGetter(allData)}
      renderInput={(params) => (
        <TextField
          {...params}
          onChange={handleInputChange}
          fullWidth
          label={label}
          error={Boolean(error)}
          helperText={error}
        />
      )}
      ListboxProps={{
        style: {
          maxHeight: "300px",
          overflowY: "auto",
        },
        onScroll: handleScroll,
      }}
      {...(isMulti ? { isOptionEqualToValue: (option, value) => option._id === value._id } : {})}
    />
  );
}

export default React.memo(InfiniteAutocomplete);
