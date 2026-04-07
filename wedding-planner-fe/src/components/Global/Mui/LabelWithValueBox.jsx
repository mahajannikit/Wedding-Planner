import { Box } from "@mui/material";
import React from "react";
import StyledPara from "./StyledPara";
import { styles } from "./mui.styles";

function LabelWithValueBox({
  label,
  value,
  href,
  children,
  customWrapperStyles,
  customHeadingStyles,
  customParaStyles,
  ...props
}) {
  const handleRedirect = () => {
    if (href) window.open(href, "_blank");
  };
  return (
    <Box css={customWrapperStyles}>
      <StyledPara
        opacity="0.6"
        textTransform="capitalize"
        gutterBottom
        css={customHeadingStyles}
        {...props}
      >
        {label}
      </StyledPara>
      {children || (
        <StyledPara
          onClick={handleRedirect}
          fontWeight="bold"
          css={[href ? styles.labelWithValueBoxText : {}, customParaStyles]}
        >
          {value}
        </StyledPara>
      )}
    </Box>
  );
}

export default LabelWithValueBox;
