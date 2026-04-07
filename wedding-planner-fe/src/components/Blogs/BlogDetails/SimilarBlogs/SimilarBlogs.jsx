import { Container, Grid, Stack, useMediaQuery } from "@mui/material";
import BlogCard from "@src/components/Global/Card/BlogCard/BlogCard";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";

function SimilarBlogs({ similarBlogsData = [], blogCategoryName }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <SectionWrapper component="section">
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
        >
          <StyledText
            variant="h2"
            title={`Related Reads from ${blogCategoryName}`}
            highlights={[
              {
                text: blogCategoryName,
                props: {
                  as: "span",
                  variant: "h2",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <StyledPara>
          Explore more articles that resonate with your interests. Dive deeper into this category
          with our handpicked selections, perfectly tailored to expand your knowledge and satisfy
          your curiosity.
        </StyledPara>
        <Grid mt={4} container spacing={2}>
          {similarBlogsData.map((blog) => (
            <Grid key={blog._id} item xs={12} sm={6} md={4}>
              <BlogCard {...blog} />
            </Grid>
          ))}
        </Grid>
        {similarBlogsData.length === 0 && (
          <StyledPara variant="h5" textAlign="center">
            Currently, there are no blogs available. We&apos;re always working on bringing you fresh
            and insightful content, so please check back soon!
          </StyledPara>
        )}
      </Container>
    </SectionWrapper>
  );
}

export default SimilarBlogs;
