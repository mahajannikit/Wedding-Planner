import { Grid } from "@mui/material";
import { Email, Favorite, Reviews, Visibility } from "@mui/icons-material";
import OverviewCard from "@src/components/Global/OverviewCard/OverviewCard";
import { VendorPanelSectionWrapper } from "@src/theme/Global.styles";
import { useError } from "@src/hooks/useError";
import { formatNumber } from "@src/utils/commonFn";

import PageViewsCard from "./VendorPanelOverviewPagesViewChart";
import ProfileCompletionCard from "./VendorPanelOverviewProfilePercetange";
import { styles } from "./vendorPanelOverview.styles";

function VendorPanelOverview({ error, dashboardGraphData, dashboardData }) {
  useError(error);
  return (
    <VendorPanelSectionWrapper component="section">
      <Grid container justifyContent="space-between" spacing={2} width="100%">
        <Grid item xs={12} sm={6} md={4}>
          <OverviewCard
            secondaryText="Total Enquiries"
            mainText={dashboardData?.enquiryCount ?? 0}
            icon={Email}
            customIconStyles={styles.overviewCardIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <OverviewCard
            secondaryText="Total Reviews"
            mainText={formatNumber(dashboardData?.reviewCount ?? 0)}
            icon={Reviews}
            customIconStyles={styles.overviewCardIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <OverviewCard
            secondaryText="Total Page Views"
            mainText={formatNumber(dashboardData?.viewCount ?? 0)}
            icon={Visibility}
            customIconStyles={styles.overviewCardIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <OverviewCard
            secondaryText="Total Wishlisted"
            mainText={formatNumber(dashboardData?.wishListCount ?? 0)}
            icon={Favorite}
            customIconStyles={styles.overviewCardIcon}
          />
        </Grid>
      </Grid>
      <Grid container justifyContent="space-between" mt={4} spacing={2} width="100%">
        <Grid item xs={12} md={8}>
          <PageViewsCard dashboardGraphData={dashboardGraphData} />
        </Grid>
        <Grid item xs={12} md={4}>
          <ProfileCompletionCard />
        </Grid>
      </Grid>
    </VendorPanelSectionWrapper>
  );
}

export default VendorPanelOverview;
