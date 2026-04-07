import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import { useError } from "@src/hooks/useError";
import GalleryDetails from "./GalleryDetails";
import GalleryDetailsSimilarAsset from "./GalleryDetailsSimilarAsset";

function GalleryDetailsContainer(props) {
  useError(props?.error);
  return (
    <>
      <Breadcrumbs />
      <GalleryDetails {...props} />
      <GalleryDetailsSimilarAsset {...props} />
      <AreYouVendor />
    </>
  );
}

export default GalleryDetailsContainer;
