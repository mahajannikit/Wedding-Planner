import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import InvitesListByTypeHeroSection from "../InvitesListByTypeHeroSection/InvitesListByTypeHeroSection";
import InvitesListingGridContainer from "../InvitesListingGrid/InvitesListingGrid.container";

function InvitesListByTypeContainer(props) {
  return (
    <>
      <InvitesListByTypeHeroSection {...props} />
      <Breadcrumbs />
      <InvitesListingGridContainer {...props} />
      <AreYouVendor />
    </>
  );
}

export default InvitesListByTypeContainer;
