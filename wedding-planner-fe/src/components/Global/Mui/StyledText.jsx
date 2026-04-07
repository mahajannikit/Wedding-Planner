/* eslint-disable react/no-array-index-key */
import React from "react";
import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import { COLORS } from "@src/lib/constants/colors";

const Highlight = styled(Typography)`
  font-weight: ${(props) => props.fontWeight || 400};
  color: ${(props) => props.color || COLORS.PRIMARY.main};
`;

function StyledText({ title, highlights = [], showArrow = false, ...props }) {
  // First, replace <br/> tags with a unique marker
  const lineBreakMarker = "%%BR%%";
  let modifiedTitle = title.replace(/<br\s*\/?>/gi, lineBreakMarker);

  // Continue with your highlight replacement logic
  highlights.sort((a, b) => b.text.length - a.text.length);
  highlights.forEach((highlight, index) => {
    const marker = `%%%${index}%%%`;
    modifiedTitle = modifiedTitle.split(highlight.text).join(marker);
  });

  const elements = modifiedTitle.split(/(\s+)/).flatMap((segment, index) => {
    // Check if the segment is a line break marker
    if (segment === lineBreakMarker) {
      return <br key={`br-${index}`} />;
    }
    // Process highlight markers
    const match = segment.match(/^%%%(\d+)%%%$/);
    if (match) {
      const highlight = highlights[parseInt(match[1], 10)];
      return (
        <Highlight key={segment} color={highlight.color} {...highlight.props}>
          {highlight.text}
        </Highlight>
      );
    }
    return segment;
  });

  return (
    <Typography fontWeight={400} {...props}>
      {elements}
      {showArrow && (
        <>
          &nbsp;&nbsp;
          <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" style={{ width: "40px" }} />
        </>
      )}
    </Typography>
  );
}

export default StyledText;
