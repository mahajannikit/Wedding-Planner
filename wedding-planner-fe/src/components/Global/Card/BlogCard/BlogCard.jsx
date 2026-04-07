/* eslint-disable react/no-danger */
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { transformImagePath } from "@src/utils/commonFn";
import DOMPurify from "isomorphic-dompurify";
import { COLORS } from "@src/lib/constants/colors";
import moment from "moment";
import { StyledLink } from "@src/theme/Global.styles";
import { ROUTES } from "@src/lib/constants/routes";

import { useRouter } from "next/router";
import { styles } from "./blogsCard.styles";
// import WishlistButton from "../../WishlistButton/WishlistButton";

function BlogCard({
  // _id,
  banner,
  title,
  description,
  categoryDetails,
  readTime,
  createdAt,
  slug,
  isVariant2,
  // wishlist,
}) {
  const router = useRouter();
  const sanitizedDescription = DOMPurify.sanitize(description);
  const handleRedirect = ()=>{
    router.push(`${ROUTES.BLOG.BLOG_DETAILS}/${slug}`)
  }
  return (
    <Card
      css={[styles.cardWrapper, isVariant2 && styles.cardWrapperVar2]}
      className="parsed-html-wrapper"
      onClick={handleRedirect}
    >
      {/* <WishlistButton
        isWishlisted={wishlist?.length > 0}
        itemId={_id}
        itemType="blog"
        customCss={styles.whishList}
      /> */}
      <CardMedia
        image={transformImagePath(banner)}
        title={title}
        css={[styles.cardMedia, isVariant2 && styles.cardMediaVar2]}
      />
      <Stack
        height="100%"
        justifyContent="space-between"
        css={isVariant2 && styles.cardContentWrapper}
      >
        <CardContent css={styles.cardContent}>
          <Stack direction="row" mb={1} alignItems="center" spacing={1}>
            {categoryDetails && (
              <>
                <Tooltip title={categoryDetails.categoryName}>
                  <Box>
                    <StyledLink href={`${ROUTES.BLOG.INDEX}${categoryDetails.categorySlug}`}>
                      <StyledPara
                        variant="p6"
                        color={COLORS.GLOBAL.PRIMARY1}
                        textTransform="uppercase"
                        css={styles.categoryName}
                      >
                        {categoryDetails.categoryName}
                      </StyledPara>
                    </StyledLink>
                  </Box>
                </Tooltip>
                <span>•</span>
              </>
            )}
            <StyledPara variant="p6" opacity="0.5">
              {readTime}min
            </StyledPara>
          </Stack>
          <Typography gutterBottom variant="h5" textTransform="capitalize">
            {title}
          </Typography>
          <StyledPara variant="p6">
            <span
              dangerouslySetInnerHTML={{
                __html: `${sanitizedDescription.substring(0, 40)}...`,
              }}
            />
          </StyledPara>
        </CardContent>
        <CardActions css={styles.cardAction}>
          <StyledPara opacity="0.5" variant="p6">
            {moment(createdAt).format("MMMM Do YYYY")}
          </StyledPara>
          <StyledLink href={`${ROUTES.BLOG.BLOG_DETAILS}/${slug}`}>
            <Button size="small">Read More</Button>
          </StyledLink>
        </CardActions>
      </Stack>
    </Card>
  );
}

export default BlogCard;
