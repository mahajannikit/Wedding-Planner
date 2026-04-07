/* eslint-disable indent */
import React, { useCallback, useState } from "react";
import { InsertPhoto, PhotoAlbum, VideoCameraBack } from "@mui/icons-material";
import { Button, ButtonGroup, Stack, Typography, useMediaQuery } from "@mui/material";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import { useDispatch, useSelector } from "react-redux";
import { loadVendorData, selectPortfolio } from "@src/store/slices/vendorsData.slice";
import { filterOutVendorPortfolio, formatNumber } from "@src/utils/commonFn";

import {
  createVendorPortfolio,
  getAllVendorPortfolioAssets,
} from "@src/services/api/assets.service";
import { selectUserData } from "@src/store/slices/auth.slice";
import VendorPortfolioAlbumGuidelines from "./VendorPortfolioAlbumGuidelines";
import VendorPortfolioGrid from "./VendorPortfolioGrid";
import AddAssetPortfolioModal from "./VendorPortfolioAddModal";

function VendorPortfolio() {
  const user = useSelector(selectUserData);
  const dispatch = useDispatch();
  const { allPhotos, photosByAlbum, videos } = useSelector(selectPortfolio);
  const albumName = Object.keys(photosByAlbum);
  const [isAddAssetsModalOpen, setIsAddAssetsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activePortfolioType, setActivePortfolioType] = useState(PORTFOLIO_TYPE.PHOTOS);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const isButtonActive = (portfolioType) => portfolioType === activePortfolioType;

  const handlePortfolioTypeChange = useCallback(
    (value) => () => {
      setActivePortfolioType(value);
    },
    []
  );

  const toggleAssetModalOpen = () => setIsAddAssetsModalOpen((prev) => !prev);

  const fetcher = useCallback(async () => {
    const response = await getAllVendorPortfolioAssets({
      sourceId: user._id,
    });
    if (response) {
      const assetsData = filterOutVendorPortfolio(response?.data);
      dispatch(
        loadVendorData({
          portfolio: {
            allPhotos: assetsData.allPhotos,
            photosByAlbum: assetsData.photosByAlbum,
            videos: assetsData.videos,
          },
        })
      );
    }
  }, [dispatch, user?._id]);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "fileData") {
        data.fileData.forEach((file) => {
          formData.append("fileData", file);
        });
      } else {
        formData.append(key, key === "tags" ? JSON.stringify(data[key]) : data[key]);
      }
    });
    const response = await createVendorPortfolio(formData);
    setIsLoading(false);
    return response;
  };

  const renderAssetGrid = useCallback(() => {
    switch (activePortfolioType) {
      case PORTFOLIO_TYPE.PHOTOS:
        return (
          <VendorPortfolioGrid
            portfolioType={activePortfolioType}
            data={allPhotos}
            fetcher={fetcher}
          />
        );
      case PORTFOLIO_TYPE.ALBUM:
        return (
          <VendorPortfolioGrid
            portfolioType={activePortfolioType}
            data={albumName}
            allAlbumData={photosByAlbum}
            fetcher={fetcher}
          />
        );
      case PORTFOLIO_TYPE.VIDEOS:
        return (
          <VendorPortfolioGrid
            portfolioType={activePortfolioType}
            data={videos}
            fetcher={fetcher}
          />
        );
      default:
        return <Typography>No Component found</Typography>;
    }
  }, [activePortfolioType, allPhotos, albumName, photosByAlbum, videos, fetcher]);

  return (
    <Stack direction="column" spacing={4}>
      <VendorPortfolioAlbumGuidelines />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={isSDown ? 2 : 0}
        alignItems="center"
        justifyContent="space-between"
      >
        <Button size="small" variant="outlined" onClick={toggleAssetModalOpen}>
          Upload Assets
        </Button>
        <ButtonGroup size="small" variant="outlined" aria-label="Basic button group">
          <Button
            variant={isButtonActive(PORTFOLIO_TYPE.PHOTOS) ? "contained" : "outlined"}
            startIcon={<InsertPhoto fontSize="small" />}
            onClick={handlePortfolioTypeChange(PORTFOLIO_TYPE.PHOTOS)}
          >
            {formatNumber(allPhotos.length)} Photos
          </Button>
          <Button
            variant={isButtonActive(PORTFOLIO_TYPE.ALBUM) ? "contained" : "outlined"}
            startIcon={<PhotoAlbum fontSize="small" />}
            onClick={handlePortfolioTypeChange(PORTFOLIO_TYPE.ALBUM)}
          >
            {formatNumber(albumName.length)} Albums
          </Button>
          <Button
            variant={isButtonActive(PORTFOLIO_TYPE.VIDEOS) ? "contained" : "outlined"}
            startIcon={<VideoCameraBack fontSize="small" />}
            onClick={handlePortfolioTypeChange(PORTFOLIO_TYPE.VIDEOS)}
          >
            {formatNumber(videos.length)} Videos
          </Button>
        </ButtonGroup>
      </Stack>
      {renderAssetGrid()}
      <AddAssetPortfolioModal
        loading={isLoading}
        isAddAssetsModalOpen={isAddAssetsModalOpen}
        handleModalClose={toggleAssetModalOpen}
        handleModalSubmit={handleSubmit}
        fetcher={fetcher}
        albumNames={albumName}
      />
    </Stack>
  );
}

export default VendorPortfolio;
