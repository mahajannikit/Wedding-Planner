import { generateRandomKey } from "@src/utils/generate.utils";
import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import { styles } from "./lists.styles";

function Lists({
  heading,
  headingLink,
  links = [],
  customWrapperStyles = {},
  customHeadingStyles = {},
  customLinkStyles = {},
  ...props
}) {
  return (
    <Stack
      direction="column"
      component="ul"
      css={[styles.wrapper, customWrapperStyles]}
      spacing={1}
      {...props}
    >
      <Box component="li" css={[styles.listHeading, customHeadingStyles]}>
        <Typography {...(headingLink ? { component: "a", href: headingLink } : {})} variant="p6">
          {heading}
        </Typography>
      </Box>
      {links.map((link) => (
        <Box key={generateRandomKey()} component="li" css={[styles.listLinks, customLinkStyles]}>
          <Typography component="a" variant="p5" href={link.href}>
            {link.label}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}

export default Lists;
