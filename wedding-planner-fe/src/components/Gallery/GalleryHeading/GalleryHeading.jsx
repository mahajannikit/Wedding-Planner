import { Box, Container, Stack, useMediaQuery } from "@mui/material";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useMemo } from "react";
// import GalleryAllTagsCarousel from "../GalleryAllTagsCarousel/GalleryAllTagsCarousel";

const content = {
  allAssets: {
    title: "Explore Our Vast Gallery of Over {{count}} Assets",
    description:
      "Dive into our expansive collection featuring more than {{count}} unique visuals. From stunning photography to captivating videos, every asset tells its own story. Browse the full array or use tags to focus your search on specific themes or styles. Begin your visual adventure today and discover the perfect images and footage for your needs.",
  },
  tagDetails: {
    title: "Explore Our Curated Collection of {{tagName}} – {{count}} Key Visuals",
    description:
      "Delve into our specially curated selection of {{tagName}} visuals, featuring {{count}} unique pieces tailored to your interests. From insightful photography to engaging videos, each item has been handpicked to showcase the best of [Tag Name]. Browse this focused collection and discover the perfect assets that resonate with your creative vision or project needs.",
  },
};

function GalleryHeading({
  // tags,
  assetsTotalCount = 0,
  tagDetails,
}) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const title = useMemo(() => {
    if (tagDetails?.tagLabel) {
      return content.tagDetails.title
        .replace("{{tagName}}", tagDetails.tagLabel)
        .replace("{{count}}", assetsTotalCount);
    }
    return content.allAssets.title.replace("{{count}}", assetsTotalCount).toLowerCase();
  }, [tagDetails, assetsTotalCount]);

  const description = useMemo(() => {
    if (tagDetails?.tagLabel) {
      return content.tagDetails.description
        .replace("{{tagName}}", tagDetails.tagLabel)
        .replace("{{count}}", assetsTotalCount)
        .toLowerCase();
    }
    return content.allAssets.description.replace("{{count}}", assetsTotalCount).toLowerCase();
  }, [tagDetails, assetsTotalCount]);

  const highlightsText = useMemo(() => {
    const temp = [];
    if (tagDetails?.tagLabel) {
      temp.push({
        text: tagDetails.tagLabel.toLowerCase(),
        props: {
          as: "span",
          variant: "h2",
        },
      });
      if (assetsTotalCount) {
        temp.push({
          text: assetsTotalCount || 0,
          props: {
            as: "span",
            variant: "h2",
          },
        });
      }

      return temp;
    }
    temp.push({
      text: assetsTotalCount || 0,
      props: {
        as: "span",
        variant: "h3",
      },
    });
    return temp;
  }, [tagDetails, assetsTotalCount]);

  return (
    <SectionWrapper component="section" pb="32px !important">
      <Container>
        <Stack direction="column" spacing={4}>
          <Box css={globalStyles.headingWrapper}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="flex-start"
              gap={isSDown ? 1 : 2}
              width="100%"
              css={globalStyles.headingWrapper}
            >
              <StyledText
                variant="h2"
                title={title}
                textAlign="center"
                textTransform="capitalize"
                highlights={highlightsText}
              />
              {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
            </Stack>

            <ReadMore opacity="0.5" maxCharacterCount={200}>
              {description}
            </ReadMore>
          </Box>
          {/* <GalleryAllTagsCarousel
            tags={tags}
            assetsTotalCount={assetsTotalCount}
            selectedTagDetails={tagDetails}
          /> */}
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default GalleryHeading;
