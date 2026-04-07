import { Box, Button, Container, Stack, useMediaQuery } from "@mui/material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import StyledText from "../Global/Mui/StyledText";
import StyledPara from "../Global/Mui/StyledPara";

function AboutUsContent({ title, highlights, description, haveCta }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const router = useRouter();

  const redirectToVendorPage = () => {
    router.push(ROUTES.VENDOR.INDEX);
  };

  return (
    <SectionWrapper as="section">
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title={title}
            textAlign="center"
            highlights={[
              {
                text: highlights,
                props: {
                  as: "span",
                  variant: "h2",
                  textAlign: "center",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <StyledPara mt={1}>{description}</StyledPara>
        {haveCta && (
          <Box mt={2} textAlign="center" onClick={redirectToVendorPage}>
            <Button variant="contained">Browse Vendor</Button>
          </Box>
        )}
      </Container>
    </SectionWrapper>
  );
}

export default AboutUsContent;
