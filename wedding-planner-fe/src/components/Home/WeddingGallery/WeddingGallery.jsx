import { Button, Container, Stack, useMediaQuery } from "@mui/material";
import { ArrowRightAlt } from "@mui/icons-material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { styles } from "./weddingGallery.styles";
import ImageGrid from "./ImageGrid";

function WeddingGallery() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const router = useRouter();

  const handleRedirectToTagsPage = () => {
    router.push(`${ROUTES.GALLERY.INDEX}`);
  };

  return (
    <SectionWrapper as="section" css={styles.wrapper}>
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
            title="Visions of Love: The Wedding Gallery"
            textAlign="center"
            highlights={[
              {
                text: "Wedding Gallery",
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
        <StyledPara textAlign={isSDown ? "left" : "center"} mt={1}>
          Love in Every Frame. Explore the magic of real weddings
        </StyledPara>
        <ImageGrid />
        <Stack direction="row" alignItems="center" justifyContent="center" mt={2}>
          <Button
            variant="contained"
            endIcon={<ArrowRightAlt />}
            onClick={handleRedirectToTagsPage}
          >
            View All Photos
          </Button>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default WeddingGallery;
