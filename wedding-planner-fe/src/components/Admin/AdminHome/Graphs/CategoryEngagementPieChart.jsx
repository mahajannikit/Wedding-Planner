import React from "react";
import { Box, Card, CardContent, CardHeader, Stack, Typography } from "@mui/material";
import Graph from "@src/components/Global/Graphs/Graph";

import { useEngagementPieChartOptions } from "./graphs.hooks";

function CategoryEngagementPieChart({ chartSeries, labels, customStyles }) {
  const chartOptions = useEngagementPieChartOptions(labels);

  return (
    <Card css={customStyles}>
      <CardHeader title="Enagements" />
      <CardContent>
        <Graph height={300} options={chartOptions} series={chartSeries} type="donut" width="100%" />
        <Stack
          alignItems="center"
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          spacing={3}
          sx={{ mt: 2 }}
        >
          {chartSeries.map((item, index) => {
            const label = labels[index];

            return (
              <Box
                key={label}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ my: 1 }} variant="h6">
                  {label}
                </Typography>
                <Typography color="text.secondary" variant="subtitle2">
                  {item}%
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default CategoryEngagementPieChart;
