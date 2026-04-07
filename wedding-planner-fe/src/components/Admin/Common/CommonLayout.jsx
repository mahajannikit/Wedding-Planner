import { Add } from "@mui/icons-material";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import ExportAllButton from "@src/components/Global/ExportAll/ExportAllButton";
import { MainWrapper } from "@src/theme/Global.styles";
import React, { useState } from "react";
import { Search } from "./Search";

function CommonLayout({
  title,
  customStyles,
  children,
  buttonHandler,
  apiEndPoint,
  methodType = "GET",
  searchPlaceholder,
  searchHandler = (searchVal) => searchVal,
}) {
  const [searchValue, setSearchValue] = useState("");
  const search = () => {
    searchHandler(searchValue);
  };
  return (
    <MainWrapper css={customStyles}>
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Stack direction="row" justifyContent="space-between" spacing={4}>
            <Stack spacing={1}>
              <Typography variant="h4">{title}</Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              {buttonHandler && (
                <Button startIcon={<Add />} variant="contained" onClick={buttonHandler}>
                  Add
                </Button>
              )}
              <ExportAllButton apiEndPoint={apiEndPoint} methodType={methodType} />
            </Stack>
          </Stack>
          <Search
            searchPlaceholder={searchPlaceholder}
            onChangeHandler={setSearchValue}
            value={searchValue}
            searchHandler={search}
          />
          <Box sx={{ width: "100%" }}>{children}</Box>
        </Stack>
      </Container>
    </MainWrapper>
  );
}

export default CommonLayout;
