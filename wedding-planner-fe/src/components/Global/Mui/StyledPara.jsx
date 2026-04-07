import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import React from "react";

const Para = styled(Typography)`
  font-weight: ${(props) => props.fontWeight || 400};
  opacity: ${(props) => props.opacity || "0.8"};
  color: ${(props) =>
    `${props.color}!important` || "unset"}; // Default highlight color or prop-based color: ;
`;

function StyledPara({ children, ...props }) {
  return (
    <Para variant="p5" {...props}>
      {children}
    </Para>
  );
}

export default StyledPara;
