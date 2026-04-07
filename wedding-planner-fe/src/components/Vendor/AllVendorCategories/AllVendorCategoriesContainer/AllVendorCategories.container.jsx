import React from "react";
import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import { useError } from "@src/hooks/useError";
import AllVendorHeroSection from "../AllVendorHeroSection/AllVendorHeroSection";
import AllVendorCategoriesGrid from "../AllVendoCategoriesGrid/AllVendorCategoriesGrid";
import AllVendorCategoriesTopVendorsContainer from "../AllVendorCategoriesTopVendors/AllVendorCategoriesTopVendors.container";
import AreYouVendor from "../../AreYouVendor/AreYouVendor";

function AllVendorCategoriesContainer({ allVendors, topVendors, error }) {
  useError(error);
  return (
    <>
      <AllVendorHeroSection />
      <Breadcrumbs />
      <AllVendorCategoriesGrid />
      <AllVendorCategoriesTopVendorsContainer allVendors={allVendors} topVendors={topVendors} />
      <AreYouVendor />
    </>
  );
}

export default AllVendorCategoriesContainer;
