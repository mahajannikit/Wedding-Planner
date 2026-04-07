/* eslint-disable indent */
import { Container, Grid, Skeleton, Stack, useMediaQuery } from "@mui/material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";
import { selectTrendingBlogs } from "@src/store/slices/siteGlobals";
import { generateRandomKey } from "@src/utils/generate.utils";
import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import BlogCard from "@src/components/Global/Card/BlogCard/BlogCard";
import { styles } from "./blogs.styles";

function Blogs() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  // @API Data
  const allBlogs = useSelector(selectTrendingBlogs);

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
            title="Wedding Whispers: The Blog"
            textAlign="center"
            highlights={[
              {
                text: "The Blog",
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
        <StyledPara mt={1} textAlign={isSDown ? "left" : "center"}>
          Trendsetters and Tips. Your ultimate wedding planning resource
        </StyledPara>
        <Grid container css={styles.blogsCardWrapper} spacing={2}>
          {allBlogs.length === 0
            ? Array.from(new Array(4)).map(() => (
                <Grid item xs={12} sm={6} lg={3} key={generateRandomKey()} css={styles.gridItem}>
                  <Skeleton variant="rectangular" width="100%" height={250} />
                </Grid>
              ))
            : allBlogs.map((item) => (
                <Grid item xs={12} sm={6} lg={3} key={item.id} css={styles.gridItem}>
                  <BlogCard {...item} />
                </Grid>
              ))}
        </Grid>
      </Container>
    </SectionWrapper>
  );
}

export default Blogs;
