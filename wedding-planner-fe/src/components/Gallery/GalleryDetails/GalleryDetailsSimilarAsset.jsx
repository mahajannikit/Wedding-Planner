import GalleryImageList from "../GalleryImageList/GalleryImageList";

function GalleryDetailsSimilarAsset({ assetDetails, similarAssets, similarAssetsTotalCount }) {
  return (
    <GalleryImageList
      assets={similarAssets}
      assetsTotalCount={similarAssetsTotalCount}
      tagsIdArray={assetDetails?.tags}
      forSimilarPhotos
    />
  );
}

export default GalleryDetailsSimilarAsset;
