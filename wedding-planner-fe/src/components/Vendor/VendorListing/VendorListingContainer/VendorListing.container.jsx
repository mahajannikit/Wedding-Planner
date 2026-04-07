import React, { useState } from "react";
import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import VendorListingHeroSection from "../VendorListingHeroSection/VendorListingHeroSection";
import VendorListingHeadingAndLocation from "../VendorListingHeadingAndLocation/VendorListingHeadingAndLocation";
import AreYouVendor from "../../AreYouVendor/AreYouVendor";
import VendorListingGridContainer from "../VendorListingGrid/VendorListingGrid.container";

function VendorListingContainer(props) {
  const [openFilterDrawer, setOpenFilterDrawer] = useState(false);

  const openFilterModal = () => {
    setOpenFilterDrawer(true);
  };
  const toggleDrawerOpen = (value) => setOpenFilterDrawer(value);

  return (
    <>
      <VendorListingHeroSection {...props} openFilterModal={openFilterModal} />
      <Breadcrumbs />
      <VendorListingHeadingAndLocation {...props} openFilterModal={openFilterModal} />
      <VendorListingGridContainer
        openFilterDrawer={openFilterDrawer}
        toggleDrawerOpen={toggleDrawerOpen}
        {...props}
      />
      <AreYouVendor />
    </>
  );
}

export default VendorListingContainer;
