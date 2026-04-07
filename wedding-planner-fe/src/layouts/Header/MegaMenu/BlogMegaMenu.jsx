import { Box, Divider, Grid, Stack, Typography } from "@mui/material";
import React, { useMemo } from "react";
import Lists from "@src/components/Global/Lists/Lists";
import { useSelector } from "react-redux";
import { selectSiteGlobals, selectTrendingBlogs } from "@src/store/slices/siteGlobals";
import StyledImageWithText from "@src/components/Global/Mui/StyledImageWithText";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { East } from "@mui/icons-material";
import { generateRandomKey } from "@src/utils/generate.utils";
import { transformImagePath } from "@src/utils/commonFn";

import { styles } from "../header.styles";

function BlogMegaMenu() {
  const siteGlobals = useSelector(selectSiteGlobals);
  const trendingBlog = useSelector(selectTrendingBlogs)[0] || null;
  const router = useRouter();

  const blogCategories = useMemo(() => {
    const temp = siteGlobals?.blogCategories.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.BLOG.INDEX}${item.categorySlug}`,
    }));

    if (siteGlobals?.blogCategories?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.BLOG.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.blogCategories]);

  const trendingTags = useMemo(
    () =>
      siteGlobals?.trendingTags.slice(0, 5).map((item) => ({
        id: item._id,
        label: item.tagLabel,
        href: `${ROUTES.BLOG.INDEX}?tag=${item.tagSlug}`,
      })),
    [siteGlobals?.trendingTags]
  );

  const linksData = useMemo(
    () => [
      {
        heading: "By Blog Category",
        links: blogCategories,
      },
      {
        heading: "By Trending Tags",
        links: trendingTags,
      },
    ],
    [blogCategories, trendingTags]
  );

  const handleBrowseAll = () => {
    router.push(ROUTES.BLOG.INDEX);
  };

  const handleTrendingBlogClick = () => {
    router.push(`${ROUTES.BLOG.BLOG_DETAILS}/${trendingBlog?.slug}`);
  };

  return (
    <Stack direction="row" spacing={2}>
      <Grid container spacing={2} css={styles.megaMenuContentWrapper}>
        <Grid item xs={4} direction="column">
          <Typography variant="p5" fontWeight="bold" css={styles.venuesMegaMenuListHeading}>
            Trending Blog
          </Typography>
          <Box css={styles.styledImage} py={2} onClick={handleTrendingBlogClick}>
            <StyledImageWithText
              imageSrc={transformImagePath(trendingBlog?.banner)}
              overlayText={trendingBlog?.title || ""}
            />
          </Box>
        </Grid>
        {linksData.map((data) => (
          <Grid item xs={4} key={data.heading}>
            <Lists
              heading={data.heading}
              headingLink={ROUTES.BLOG.INDEX}
              links={data.links}
              customHeadingStyles={styles.venuesMegaMenuListHeading}
              customLinkStyles={styles.venuesMegaMenuListLinks}
            />
          </Grid>
        ))}
      </Grid>
      <Divider orientation="vertical" flexItem mx={2} />
      <Stack
        onClick={handleBrowseAll}
        direction="column"
        css={styles.joinUsCard}
        alignItems="center"
        justifyContent="center"
        spacing={1}
        padding={2}
        on
      >
        <Typography variant="p3" textAlign="center">
          Explore Our Blog Collection
        </Typography>
        <East color="primary" />
      </Stack>
    </Stack>
  );
}

export default BlogMegaMenu;
