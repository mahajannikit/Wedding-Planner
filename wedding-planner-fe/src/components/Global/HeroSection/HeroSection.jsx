import { SectionWrapper } from "@src/theme/Global.styles";
import React from "react";
import { Container, Stack } from "@mui/material";
import { COLORS } from "@src/lib/constants/colors";

import StyledPara from "../Mui/StyledPara";
import StyledText from "../Mui/StyledText";
import { styles } from "./heroSection.styles";

function HeroSection({ bgImage, children, title, titleHighlight, subTitle, caption }) {
  return (
    <SectionWrapper
      css={styles.wrapper}
      sx={{ backgroundImage: bgImage ? `url(${bgImage}) !important` : "unset" }}
    >
      <Container css={styles.container}>
        <Stack
          height="100%"
          direction="column"
          spacing={2}
          alignItems="center"
          justifyContent="center"
          css={styles.headingWrapper}
        >
          <Stack alignItems="center" justifyContent="center">
            <StyledText
              title={title}
              variant="h1"
              lineHeight={1}
              textTransform="capitalize"
              textAlign="center"
              gutterBottom
              highlights={[
                {
                  color: COLORS.GLOBAL.SECONDARY2,
                  text: titleHighlight,
                  props: {
                    as: "span",
                    variant: "h1",
                    textTransform: "capitalize",
                  },
                },
              ]}
            />
            <StyledPara textAlign="center" color={COLORS.GLOBAL.WHITE} opacity="1">
              {subTitle}
            </StyledPara>
          </Stack>
          {children}
          {caption && (
            <StyledPara color={COLORS.GLOBAL.WHITE} variant="p6" textAlign="center">
              {caption}
            </StyledPara>
          )}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default HeroSection;
