import React from "react";
import Box from "@mui/material/Box";

function TabPanel({ children, value, index, areaLabel, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`${areaLabel}-tabpanel-${index}`}
      aria-labelledby={`${areaLabel}-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 1, px: 0.5 }}>{children}</Box>}
    </div>
  );
}

export default TabPanel;
