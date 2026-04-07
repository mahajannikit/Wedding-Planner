/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import React, { useCallback, useEffect, useState } from "react";
import {
  Grid,
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { Delete, Info, PlayCircleOutline } from "@mui/icons-material";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import { transformImagePath } from "@src/utils/commonFn";
import StyledPara from "@src/components/Global/Mui/StyledPara";

import DialogBox from "@src/components/Admin/Common/DialogBox/DialogBox";
import { deleteVendorPortfolio } from "@src/services/api/assets.service";

import AssetPreviewModal from "@src/components/Global/AssetPreviewModal/AssetPreviewModal";
import { styles } from "./vendorPortfolio.styles";
import VendorPortfolioAlbumDetails from "./VendorPortfolioAlbumDetails";

function debounce(func, wait) {
  let timeout;
  // eslint-disable-next-line func-names
  return function (...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const additionalDataCount = 10;

function VendorPortfolioGrid({
  portfolioType,
  data,
  allAlbumData,
  fetcher,
  initialDataCount = 10,
  showAllAssets,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [assetToDelete, setAssetToDelete] = useState(null);
  const [displayedData, setDisplayedData] = useState([]);
  const [loadMore, setLoadMore] = useState(false);
  const [previewLink, setPreviewLink] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  useEffect(() => {
    if (portfolioType !== PORTFOLIO_TYPE.ALBUM) {
      setSelectedAlbum(null);
    }
  }, [portfolioType]);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop + 1 >=
      document.documentElement.scrollHeight
    ) {
      setLoadMore(true);
    }
  }, []);

  useEffect(() => {
    const debouncedScroll = debounce(handleScroll, 100);
    window.addEventListener("scroll", debouncedScroll);

    return () => {
      window.removeEventListener("scroll", debouncedScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    if (loadMore && displayedData.length < data.length) {
      const nextData = data.slice(displayedData.length, displayedData.length + additionalDataCount);
      setDisplayedData((prevData) => [...prevData, ...nextData]);
      setLoadMore(false); // Reset load more flag
    }
  }, [loadMore, data, displayedData.length]);

  useEffect(() => {
    const slicedData = data.length > initialDataCount ? data.slice(0, initialDataCount) : data;
    setDisplayedData(slicedData);
  }, [data, initialDataCount, portfolioType]);

  const handlePreview = useCallback((link, type) => {
    setPreviewLink({ link, type });
  }, []);

  const handleCloseConfirmDeleteModal = useCallback(() => {
    setAssetToDelete(null);
  }, []);

  const handleDelete = useCallback((item) => {
    setAssetToDelete(item);
  }, []);

  const handleDeleteFromDialog = useCallback(async () => {
    setIsLoading(true);
    await deleteVendorPortfolio({
      deleteAsset: assetToDelete.length ? [...assetToDelete] : [{ ...assetToDelete }],
    });
    fetcher();
    setIsLoading(false);
    handleCloseConfirmDeleteModal();
    if (assetToDelete.length) {
      setSelectedAlbum(null);
    }
  }, [assetToDelete, fetcher, handleCloseConfirmDeleteModal]);

  return (
    <Grid container>
      <RenderGrid
        portfolioType={portfolioType}
        displayedData={displayedData}
        data={data}
        allAlbumData={allAlbumData}
        selectedAlbum={selectedAlbum}
        setSelectedAlbum={setSelectedAlbum}
        handleDelete={handleDelete}
        handlePreview={handlePreview}
        showAllAssets={showAllAssets}
        isSDown={isSDown}
      />
      {previewLink && (
        <AssetPreviewModal
          previewLink={previewLink}
          handleClose={() => setPreviewLink(null)}
          galleryItems={selectedAlbum ? allAlbumData[selectedAlbum] : []}
        />
      )}
      <DialogBox
        title="Are you sure want to delete it?"
        open={!!assetToDelete}
        handleClose={handleCloseConfirmDeleteModal}
        submitHandler={handleDeleteFromDialog}
        loading={isLoading}
      />
    </Grid>
  );
}

function RenderGrid({
  portfolioType,
  displayedData,
  data,
  allAlbumData,
  selectedAlbum,
  setSelectedAlbum,
  handleDelete,
  handlePreview,
  showAllAssets,
  isSDown,
}) {
  const renderOverlayIcons = useCallback(
    (item, isVideo = false) => (
      <OverlayIcons
        item={item}
        isVideo={isVideo}
        handleDelete={handleDelete}
        handlePreview={handlePreview}
      />
    ),
    [handleDelete, handlePreview]
  );

  const renderGridItem = useCallback(
    (item, isVideo = false) => (
      <GridItem
        item={item}
        isVideo={isVideo}
        renderOverlayIcons={renderOverlayIcons}
        showAllAssets={showAllAssets}
      />
    ),
    [renderOverlayIcons, showAllAssets]
  );

  switch (portfolioType) {
    case PORTFOLIO_TYPE.PHOTOS:
    case PORTFOLIO_TYPE.VIDEOS:
      return (
        <Grid item xs={12}>
          <ImageList variant="masonry" css={styles.imageListWrapper} rowHeight={200} gap={16}>
            {displayedData.map((item) =>
              renderGridItem(
                item,
                showAllAssets
                  ? item?.assetType === "video"
                  : portfolioType === PORTFOLIO_TYPE.VIDEOS
              )
            )}
          </ImageList>
          {displayedData.length === 0 ? (
            <StyledPara textAlign="center" variant="p6" mt={2}>
              No photos in portfolio...
            </StyledPara>
          ) : displayedData.length >= data.length ? (
            <StyledPara textAlign="center" variant="p6" mt={2}>
              No more {portfolioType === PORTFOLIO_TYPE.VIDEOS ? "videos" : "photos"} to load.
            </StyledPara>
          ) : (
            <StyledPara textAlign="center" variant="p6" mt={2}>
              Loading more {portfolioType === PORTFOLIO_TYPE.VIDEOS ? "videos" : "photos"} ...
            </StyledPara>
          )}
        </Grid>
      );
    case PORTFOLIO_TYPE.ALBUM:
      return (
        <>
          <Grid item xs={selectedAlbum ? 8 : 12}>
            <ImageList
              css={styles.imageListWrapper}
              rowHeight={200}
              cols={isSDown ? 2 : selectedAlbum ? 3 : 5}
              gap={16}
            >
              {Object.keys(allAlbumData).map((album) => (
                <ImageListItem
                  key={album}
                  css={styles.imageListItem}
                  onClick={() => setSelectedAlbum(album)}
                >
                  <img
                    src={transformImagePath(
                      allAlbumData[album] ? allAlbumData[album][0].assetUrl : null
                    )}
                    alt={album}
                    loading="lazy"
                  />
                  <ImageListItemBar title={typeof album === "string" ? album : "Album Name"} />
                </ImageListItem>
              ))}
            </ImageList>
            {displayedData.length >= data.length ? (
              <StyledPara textAlign="center" variant="p6" mt={2}>
                No more albums to load.
              </StyledPara>
            ) : (
              <StyledPara textAlign="center" variant="p6" mt={2}>
                Loading more albums...
              </StyledPara>
            )}
          </Grid>
          {selectedAlbum && (
            <Grid item xs={4} css={styles.albumGridWrapper}>
              <VendorPortfolioAlbumDetails
                albumName={selectedAlbum}
                handleAlbumDetailModalClose={() => setSelectedAlbum(null)}
                renderGridItem={renderGridItem}
                albumPhotos={allAlbumData[selectedAlbum] || []}
                handleDelete={handleDelete}
              />
            </Grid>
          )}
        </>
      );
    default:
      return null;
  }
}

function GridItem({ item, isVideo, renderOverlayIcons, showAllAssets }) {
  return (
    <ImageListItem key={item._id} css={styles.imageListItem}>
      <img src={transformImagePath(item.assetUrl)} alt={item._id} loading="lazy" />
      {renderOverlayIcons(item, isVideo)}
      {showAllAssets && item.album && (
        <ImageListItemBar title={typeof item.album === "string" ? item.album : "Album Name"} />
      )}
    </ImageListItem>
  );
}

function OverlayIcons({ item, isVideo, handleDelete, handlePreview }) {
  return (
    <Stack direction="row" justifyContent="space-between" p={0.5} css={styles.iconWrapper}>
      <IconButton color="inherit" onClick={() => handleDelete(item)}>
        <Delete />
      </IconButton>
      <IconButton
        color="inherit"
        onClick={() =>
          handlePreview(isVideo ? item.videoUrl : item.assetUrl, isVideo ? "video" : "image")
        }
      >
        {isVideo ? <PlayCircleOutline /> : <Info />}
      </IconButton>
    </Stack>
  );
}

export default React.memo(VendorPortfolioGrid);
