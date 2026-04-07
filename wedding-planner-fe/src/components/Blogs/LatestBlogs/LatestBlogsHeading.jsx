import { Box, Stack } from "@mui/material";
import { Container, useMediaQuery } from "@mui/system";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useMemo } from "react";
import LatestBlogsCategoryCarousel from "./LatestBlogsCategoryCarousel";

const content = {
  allBlogs: {
    title: "Latest Insights and Ideas",
    description:
      "From the practical to the inspirational, our latest posts are your guide to staying ahead in every category.",
  },
  blogCategory: {
    title: "Discover Our {{category}} Insights",
    description:
      "Uncover the latest trends, essential tips, and in-depth guides dedicated to {{category}}. Whether you're a novice or an expert, there's something here for everyone",
  },
};

function LatestBlogsHeadings({ blogCategoryDetails = null }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const title = useMemo(() => {
    if (blogCategoryDetails?.categoryName) {
      return content.blogCategory.title.replace("{{category}}", blogCategoryDetails?.categoryName);
    }
    return content.allBlogs.title.toLowerCase();
  }, [blogCategoryDetails?.categoryName]);

  const description = useMemo(() => {
    if (blogCategoryDetails?.categoryName) {
      return content.blogCategory.description.replace(
        "{{category}}",
        blogCategoryDetails?.categoryName
      );
    }
    return content.allBlogs.description.toLowerCase();
  }, [blogCategoryDetails?.categoryName]);

  const highlightsText = useMemo(() => {
    const temp = [];
    if (blogCategoryDetails?.categoryName) {
      temp.push({
        text: blogCategoryDetails?.categoryName.toLowerCase(),
        props: {
          as: "span",
          variant: "h2",
        },
      });

      return temp;
    }

    return [
      {
        text: "latest",
        props: {
          as: "span",
          variant: "h2",
        },
      },
    ];
  }, [blogCategoryDetails?.categoryName]);

  return (
    <SectionWrapper component="section">
      <Container>
        <Box>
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
              textTransform="capitalize"
              textAlign="center"
              highlights={highlightsText}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <ReadMore opacity="0.5" maxCharacterCount={200}>
            {description}
          </ReadMore>
        </Box>
        <LatestBlogsCategoryCarousel selectedBlogCategory={blogCategoryDetails} />
      </Container>
    </SectionWrapper>
  );
}

export default LatestBlogsHeadings;
