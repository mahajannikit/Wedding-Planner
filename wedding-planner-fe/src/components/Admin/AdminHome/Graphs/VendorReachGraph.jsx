import React from "react";
import { Button, Card, CardActions, CardContent, CardHeader, Divider } from "@mui/material";
import { East, Refresh } from "@mui/icons-material";
import Graph from "@src/components/Global/Graphs/Graph";

import { useVendorGraphOptions } from "./graphs.hooks";

function VendorReachGraph({ chartSeries, customStyles }) {
  const chartOptions = useVendorGraphOptions();

  return (
    <Card css={customStyles}>
      <CardHeader
        action={
          <Button color="inherit" size="small" startIcon={<Refresh />}>
            Sync
          </Button>
        }
        title="Vendor Reach"
      />
      <CardContent>
        <Graph height={350} options={chartOptions} series={chartSeries} type="bar" width="100%" />
      </CardContent>
      <Divider />
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button color="inherit" endIcon={<East />} size="small">
          Overview
        </Button>
      </CardActions>
    </Card>
  );
}

export default VendorReachGraph;
