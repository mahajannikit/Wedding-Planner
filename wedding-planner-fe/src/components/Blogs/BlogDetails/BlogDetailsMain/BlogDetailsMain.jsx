/* eslint-disable react/no-danger */
import DOMPurify from "isomorphic-dompurify";
import { Box, Container, Divider, Stack, Typography, useMediaQuery } from "@mui/material";
import { ROUTES } from "@src/lib/constants/routes";
import { SectionWrapper, StyledLink } from "@src/theme/Global.styles";
import { replaceH2WithH3, transformImagePath } from "@src/utils/commonFn";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import { COLORS } from "@src/lib/constants/colors";
import moment from "moment";
import { Visibility } from "@mui/icons-material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import ShareBox from "@src/components/Global/Share/ShareBox";

import { useEffect } from "react";
import { incrementView } from "@src/services/api/view.service";
import { styles } from "./blogDetailsMain.styles";

function BlogDetailsMain({ blogDetails }) {
  useEffect(() => {
    const timeout = setTimeout(
      () => incrementView({ categoryId: blogDetails._id, categoryName: "blog" }),
      5000
    );
    return () => clearTimeout(timeout);
  }, [blogDetails._id]);

  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const alteredDescription = replaceH2WithH3(blogDetails?.description);
  const sanitizedDescription = DOMPurify.sanitize(alteredDescription);

  const postUrl = window.location.href;

  return (
    <SectionWrapper component="section" pt="0!important">
      <Container>
        <Stack direction="column" spacing={2}>
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <StyledLink
                href={`${ROUTES.BLOG.INDEX}${blogDetails?.categoryDetails?.categorySlug}`}
              >
                <Typography variant="p6" color="primary" css={styles.categoryName}>
                  {blogDetails?.categoryDetails?.categoryName}
                </Typography>
              </StyledLink>
              <Stack direction="row" spacing={1} alignItems="center">
                <Visibility fontSize="small" />
                <StyledPara>{blogDetails?.views} views</StyledPara>
              </Stack>
            </Stack>

            <Typography
              variant="h2"
              fontWeight={500}
              textTransform="capitalize"
              css={styles.heading}
            >
              {blogDetails?.title}
            </Typography>
          </Box>
          <Box css={styles.bannerWrapper}>
            <img src={transformImagePath(blogDetails?.banner)} alt="banner" />
            {!isSDown && (
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} css={styles.infoWrapper}>
                <LabelWithValueBox
                  label="Author"
                  value={blogDetails?.author}
                  color={COLORS.GLOBAL.PRIMARY1}
                />
                <Divider orientation="vertical" flexItem />
                <LabelWithValueBox
                  label="Published"
                  value={moment(blogDetails?.createdAt).format("MMMM Do YYYY")}
                  color={COLORS.GLOBAL.PRIMARY1}
                />
                <Divider orientation="vertical" flexItem />
                <LabelWithValueBox
                  label="Time to read"
                  value={`${blogDetails?.readTime}min`}
                  color={COLORS.GLOBAL.PRIMARY1}
                />
              </Stack>
            )}
          </Box>

          {isSDown && (
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} css={styles.infoWrapper}>
              <LabelWithValueBox
                label="Author"
                value={blogDetails?.author}
                color={COLORS.GLOBAL.PRIMARY1}
              />
              <Divider flexItem />
              <LabelWithValueBox
                label="Published"
                value={moment(blogDetails?.createdAt).format("MMMM Do YYYY")}
                color={COLORS.GLOBAL.PRIMARY1}
              />
              <Divider flexItem />
              <LabelWithValueBox
                label="Time to read"
                value={`${blogDetails?.readTime}min`}
                color={COLORS.GLOBAL.PRIMARY1}
              />
            </Stack>
          )}

          <Box pt={2} css={styles.descriptionWrapper} className="parsed-html-wrapper">
            <span
              dangerouslySetInnerHTML={{
                __html: sanitizedDescription,
              }}
            />
          </Box>
          <ShareBox url={postUrl} description={blogDetails?.description} />
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default BlogDetailsMain;
