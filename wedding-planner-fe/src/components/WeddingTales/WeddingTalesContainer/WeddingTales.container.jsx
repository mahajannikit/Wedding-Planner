import { useState } from "react";
import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import WeddingTalesHeroSection from "../WeddingTalesHeroSection/WeddingTalesHeroSection";
import WeddingTalesFeatured from "../WeddingTalesFeatured/WeddingTalesFeatured";
import WeddingTalesHeading from "../WeddingTalesHeading/WeddingTalesHeading";
import WeddingTalesGridContainer from "../WeddingTalesGrid/WeddingTalesGrid.container";

function WeddingTalesContainer(props) {
  const [openFilterDrawer, setOpenFilterDrawer] = useState(false);
  const openFilterModal = () => {
    setOpenFilterDrawer(true);
  };
  const toggleDrawerOpen = (value) => setOpenFilterDrawer(value);

  return (
    <>
      <WeddingTalesHeroSection openFilterModal={openFilterModal} />
      <Breadcrumbs />
      <WeddingTalesFeatured />
      <WeddingTalesHeading />
      <WeddingTalesGridContainer
        openFilterDrawer={openFilterDrawer}
        toggleDrawerOpen={toggleDrawerOpen}
        {...props}
      />
      <AreYouVendor />
    </>
  );
}

export default WeddingTalesContainer;
