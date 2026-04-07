import { Box, Container, Grid, Stack, useMediaQuery } from "@mui/material";
import BlogCard from "@src/components/Global/Card/BlogCard/BlogCard";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { selectTrendingBlogs } from "@src/store/slices/siteGlobals";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";

function TopBlogs() {
  const allBlogs = useSelector(selectTrendingBlogs);
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <SectionWrapper component="section">
      <Container>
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
              title="Editor's Choice"
              textTransform="capitalize"
              textAlign="center"
              highlights={[
                {
                  text: "Editor's",
                  props: {
                    as: "span",
                    variant: "h2",
                  },
                },
              ]}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <ReadMore opacity="0.5" maxCharacterCount={200}>
            Handpicked for quality and relevance, our Editor’s Choice section features the best
            insights and stories for your enjoyment and enlightenment.
          </ReadMore>
        </Box>
        <Grid container mt={4} spacing={2}>
          <Grid item sm={12} lg={6}>
            <BlogCard {...allBlogs[0]} />
          </Grid>
          <Grid item sm={12} lg={6} pl={2}>
            <Stack spacing={2} height="100%">
              {allBlogs.slice(1).map((blog) => (
                <BlogCard key={blog._id} {...blog} isVariant2 />
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </SectionWrapper>
  );
}

export default TopBlogs;
