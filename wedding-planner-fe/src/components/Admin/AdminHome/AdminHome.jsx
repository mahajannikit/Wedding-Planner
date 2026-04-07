import React from "react";
import { Container, Unstable_Grid2 as Grid } from "@mui/material";
import OverviewCard from "@src/components/Global/OverviewCard/OverviewCard";
import { Person } from "@mui/icons-material";
import { MainWrapper } from "@src/theme/Global.styles";
import CategoryIcon from "@mui/icons-material/Category";
import { formatNumber } from "@src/utils/commonFn";
import { styles } from "./adminHome.styles";
// import VendorReachGraph from "./Graphs/VendorReachGraph";
import CategoryEngagementPieChart from "./Graphs/CategoryEngagementPieChart";

function AdminHome({ dashboardData, dashboardPieGraphData }) {
  return (
    <MainWrapper component="main">
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} lg={3}>
            <OverviewCard
              secondaryText="Total Vendors"
              mainText={formatNumber(
                dashboardData[0]?.totalVendors[0]?.totalRegisteredVendors || 0
              )}
              icon={Person}
              customStyles={styles.overviewCard}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <OverviewCard
              secondaryText="Active Vendors"
              mainText={formatNumber(dashboardData[0]?.totalVendors[0]?.totalActiveVendors || 0)}
              icon={Person}
              customStyles={styles.overviewCard}
              customIconStyles={styles.greenIcon}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <OverviewCard
              secondaryText="Total Users"
              mainText={formatNumber(dashboardData[0]?.totalUsers || 0)}
              icon={Person}
              customStyles={styles.overviewCard}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <OverviewCard
              secondaryText="Total Vendor Categories"
              mainText={formatNumber(dashboardData[0]?.totalCategories || 0)}
              icon={CategoryIcon}
              customStyles={styles.overviewCard}
              customIconStyles={styles.rupeeIcon}
            />
          </Grid>
          {/* <Grid item xs={12} lg={8}>
            <VendorReachGraph
              chartSeries={[
                {
                  name: "This year",
                  data: [18, 16, 5, 8, 3, 14, 14, 16, 17, 19, 18, 20],
                },
                {
                  name: "Last year",
                  data: [12, 11, 4, 6, 2, 9, 9, 10, 11, 12, 13, 13],
                },
              ]}
              customStyles={{ height: "100%" }}
            />
          </Grid> */}
          <Grid item xs={12}>
            <CategoryEngagementPieChart
              chartSeries={dashboardPieGraphData.map((data) => data.vendorCount) || []}
              labels={dashboardPieGraphData.map((data) => data.categoryName) || []}
              customStyles={{ height: "100%" }}
            />
          </Grid>
        </Grid>
      </Container>
    </MainWrapper>
  );
}

export default AdminHome;
