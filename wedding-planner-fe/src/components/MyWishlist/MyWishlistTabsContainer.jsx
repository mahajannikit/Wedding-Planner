import { useState } from "react";
import StyledTabs from "../Global/Mui/StyledTabs";
import TabPanel from "../Global/Mui/TabPanel";
import { styles } from "./myWishlist.styles";
import VendorWishlistTab from "./wishlistTabs/VendorTab";
import WeddingInvitesWishlistTab from "./wishlistTabs/InviteTab";

const tabsData = [
  {
    label: "Vendors",
  },
  {
    label: "Invites",
  },
];
function MyWishlistTabsContainer({ vendorData, inviteData }) {
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  return (
    <>
      <StyledTabs
        tabs={tabsData}
        tabValue={tabValue}
        handleTabChange={handleTabChange}
        // variant="fullWidth"
        areaLabel="wishlist-tabs"
        customTabWrapperStyles={styles.tabsWrapper}
      />
      <TabPanel value={tabValue} index={0} areaLabel="wishlist-tabs" css={styles.tabPanelWrapper}>
        <VendorWishlistTab vendorData={vendorData} />
      </TabPanel>
      <TabPanel value={tabValue} index={1} areaLabel="wishlist-tabs" css={styles.tabPanelWrapper}>
        <WeddingInvitesWishlistTab inviteData={inviteData} />
      </TabPanel>
    </>
  );
}

export default MyWishlistTabsContainer;
