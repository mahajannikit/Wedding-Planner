/* eslint-disable no-nested-ternary */
import { Box, Divider, IconButton, ImageList, Paper, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Delete, KeyboardArrowLeft } from "@mui/icons-material";

import StyledPara from "@src/components/Global/Mui/StyledPara";

import { styles } from "./vendorPortfolio.styles";

const initialDataCount = 5;
const additionalDataCount = 5;

function VendorPortfolioAlbumDetails({
  albumName,
  albumPhotos,
  handleAlbumDetailModalClose,
  renderGridItem,
  handleDelete,
}) {
  const [displayedData, setDisplayedData] = useState(() => {
    if (albumPhotos.length > initialDataCount) return albumPhotos.slice(0, initialDataCount);
    return albumPhotos;
  });
  const [loadMore, setLoadMore] = useState(false);

  useEffect(() => {
    const slicedData =
      albumPhotos.length > initialDataCount ? albumPhotos.slice(0, initialDataCount) : albumPhotos;
    setDisplayedData(() => slicedData);
  }, [albumPhotos]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight
      ) {
        setLoadMore(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (loadMore && displayedData.length < albumPhotos.length) {
      const nextData = albumPhotos.slice(
        displayedData.length,
        displayedData.length + additionalDataCount
      );
      setDisplayedData((prevPhotos) => [...prevPhotos, ...nextData]);
      setLoadMore(false); // Reset load more flag
    }
  }, [loadMore, displayedData.length, albumPhotos]);

  return (
    <Stack component={Paper} direction="column" p={2} spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton size="small" onClick={handleAlbumDetailModalClose}>
              <KeyboardArrowLeft fontSize="small" />
            </IconButton>
            <Typography variant="h4" color="primary" textTransform="capitalize">
              {albumName}
            </Typography>
          </Stack>
          <StyledPara>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit, aliquam.
          </StyledPara>
        </Box>

        <IconButton
          color="error"
          className="delete-icon"
          onClick={() => handleDelete(albumPhotos, true)}
        >
          <Delete />
        </IconButton>
      </Stack>
      <Divider />
      {displayedData.length > 0 ? (
        <ImageList css={styles.imageListWrapper} cols={2} rowHeight={200} gap={16}>
          {displayedData.map((item) => renderGridItem(item, item.assetType === "video"))}
        </ImageList>
      ) : displayedData.length >= albumPhotos.length ? (
        <StyledPara textAlign="center" variant="p6">
          No more Images/Videos to load.
        </StyledPara>
      ) : (
        <StyledPara textAlign="center" variant="p6">
          Loading more Images/Videos...
        </StyledPara>
      )}
    </Stack>
  );
}

export default VendorPortfolioAlbumDetails;
