import React, { useState } from "react";
import { CalendarMonth, InsertInvitation } from "@mui/icons-material";
import {
  Card,
  CardContent,
  Typography,
  CardHeader,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import Graph from "@src/components/Global/Graphs/Graph";
import { useGetDashboardGraphData } from "@src/services/api/dashboard.service";
import { useVendorLineGraphData } from "./useGraphData.hooks";
import { styles } from "./vendorPanelOverview.styles";

// Sample data

function PageViewsCard({ dashboardGraphData }) {
  const [options, setOptions] = useState(0);
  const { data: graphData } = useGetDashboardGraphData({
    params: {
      filter: options === 0 ? "week" : "year",
    },
    initialData: dashboardGraphData,
  });
  const { dayOptions, dataSeries, monthOptions } = useVendorLineGraphData(graphData);

  const handleDayMonthChange = (event, newVal) => {
    setOptions(newVal);
  };

  return (
    <Card css={styles.cardWrapper}>
      <CardHeader
        action={
          <ToggleButtonGroup
            color="primary"
            size="small"
            value={options}
            exclusive
            onChange={handleDayMonthChange}
            aria-label="day month change"
          >
            <ToggleButton value={0} aria-label="day wise" css={styles.lineGraphBtn}>
              <InsertInvitation fontSize="small" />
              <Typography variant="p6">Days</Typography>
            </ToggleButton>
            <ToggleButton value={1} aria-label="month wise" css={styles.lineGraphBtn}>
              <CalendarMonth fontSize="small" />
              <Typography variant="p6">Months</Typography>
            </ToggleButton>
          </ToggleButtonGroup>
        }
        title={
          <Typography color="text.secondary" variant="overline">
            Page Views
          </Typography>
        }
      />
      <CardContent>
        <Graph
          options={options === 0 ? dayOptions : monthOptions}
          series={dataSeries}
          type="line"
          height={350}
        />
      </CardContent>
    </Card>
  );
}

export default PageViewsCard;
