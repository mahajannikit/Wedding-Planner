/* eslint-disable react/no-danger */
import React, { useState } from "react";
import { Link } from "@mui/material";
import DOMPurify from "isomorphic-dompurify";
import StyledPara from "./StyledPara";

function ReadMore({ children, maxCharacterCount = 100, ...props }) {
  const sanitizedContent = DOMPurify.sanitize(children);
  const [expanded, setExpanded] = useState(false);
  const shouldShowReadMore = sanitizedContent.length > maxCharacterCount;

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  return (
    <div>
      {expanded || !shouldShowReadMore ? (
        <StyledPara {...props}>
          <span dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
          {shouldShowReadMore && (
            <Link href="/" component="button" size="small" onClick={toggleExpanded}>
              Read Less
            </Link>
          )}
        </StyledPara>
      ) : (
        <StyledPara {...props}>
          <span
            dangerouslySetInnerHTML={{
              __html: `${sanitizedContent.substring(0, maxCharacterCount)}...`,
            }}
          />
          {shouldShowReadMore && (
            <Link href="/" component="button" size="small" onClick={toggleExpanded}>
              Read More
            </Link>
          )}
        </StyledPara>
      )}
    </div>
  );
}

export default ReadMore;
