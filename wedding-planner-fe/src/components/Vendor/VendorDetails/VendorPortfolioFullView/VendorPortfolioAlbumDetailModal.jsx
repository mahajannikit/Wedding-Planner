import { IconButton, ImageList, ImageListItem, Stack } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import { transformImagePath } from "@src/utils/commonFn";
import { AspectRatio, PlayCircleOutline } from "@mui/icons-material";
import { styles } from "./vendorPortfolioFullView.styles";

function VendorPortfolioAlbumDetailModal({
  albumName,
  albumData,
  isOpen,
  handleModalClose,
  openPreviewModal,
}) {
  return (
    <StyledModal modalTitle={albumName} open={isOpen} handleClose={handleModalClose} hideCta>
      <ImageList variant="masonry" css={styles.imageListWrapper} rowHeight={150} gap={16}>
        {albumData.map((item, _i) => (
          <ImageListItem
            onClick={() => openPreviewModal(item, _i)}
            key={item._id}
            css={styles.imageListItem}
          >
            <img src={transformImagePath(item.assetUrl)} alt={item._id} loading="lazy" />
            <Stack direction="row" justifyContent="flex-end" p={0.5} css={styles.iconWrapper}>
              <IconButton color="inherit" onClick={() => {}}>
                {item.assetType === "video" ? <PlayCircleOutline /> : <AspectRatio />}
              </IconButton>
            </Stack>
          </ImageListItem>
        ))}
      </ImageList>
    </StyledModal>
  );
}

export default VendorPortfolioAlbumDetailModal;
