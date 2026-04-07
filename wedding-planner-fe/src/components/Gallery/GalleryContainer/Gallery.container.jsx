import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import GalleryHeroSection from "@src/components/Gallery/GalleryHeroSection/GalleryHeroSection";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import GalleryHeading from "../GalleryHeading/GalleryHeading";
import GalleryImageListContainer from "../GalleryImageListContainer/GalleryImageList.container";

function GalleryContainer(props) {
  return (
    <>
      <GalleryHeroSection />
      <Breadcrumbs />
      <GalleryHeading {...props} />
      <GalleryImageListContainer {...props} />
      <AreYouVendor />
    </>
  );
}

export default GalleryContainer;
