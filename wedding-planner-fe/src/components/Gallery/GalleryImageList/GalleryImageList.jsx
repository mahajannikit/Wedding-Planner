/* eslint-disable indent */
import { Box, Container, ImageList, ImageListItem, Stack } from "@mui/material";
import { getAssetsByTag } from "@src/services/api/assets.service";
import { SectionWrapper } from "@src/theme/Global.styles";
import { transformImagePath } from "@src/utils/commonFn";
import { useEffect, useMemo, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import queryClient from "@src/services/apiQueryClient";
import StyledText from "@src/components/Global/Mui/StyledText";
import { styles } from "./galleryImageList.styles";

function GalleryImageList({
  assets,
  assetsTotalCount,
  tagDetails,
  tagsIdArray = null,
  forSimilarPhotos = false,
  sortBy,
}) {
  const containerRef = useRef(null);
  const router = useRouter();

  // @ API Fns:

  const fetchAssets = ({ pageParam }) =>
    getAssetsByTag(
      {
        page: pageParam,
        limit: 20,
        sort: sortBy,
      },
      {
        assetType: "image",
        ...(tagDetails || tagsIdArray ? { tags: tagsIdArray || [tagDetails?._id] } : {}),
      }
    );

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["assets", sortBy, tagDetails?._id],
    queryFn: fetchAssets,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const pagesFetched = allPages.reduce((total, page) => total + page.data.length, 0);
      if (pagesFetched < lastPage.totalCount) {
        return allPages.length + 1;
      }
      return undefined;
    },
    initialData: () => ({
      pages: [
        {
          data: assets,
          totalCount: assetsTotalCount,
        },
      ],
      pageParams: [undefined],
    }),
  });

  // @Computed Data's:
  // Flatten the pages of reviews into a single array
  const allAssetsData = useMemo(
    () => data?.pages.flatMap((page) => page.data) || [],
    [data?.pages]
  );

  // @ Effects:
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const containerBottom = container.offsetTop + container.offsetHeight;
      const scrollPosition = window.scrollY + window.innerHeight;
      if (scrollPosition >= containerBottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    queryClient.invalidateQueries("assets");
  }, [sortBy]);

  const handleRedirectToDetailPage = (assetUrl) => {
    const normalizedPath = assetUrl.replace(/\\/g, "/");
    const parts = normalizedPath.split("/");
    router.push(`${ROUTES.GALLERY.ASSET_DETAILS}/${parts.pop()}`);
  };

  return (
    <SectionWrapper component="section" pt="32px !important">
      <Container ref={containerRef}>
        {forSimilarPhotos && (
          <Box mb={4}>
            <Stack direction="row">
              <StyledText
                variant="h2"
                title="Similar Moments "
                highlights={[
                  {
                    text: "Moments",
                    props: {
                      as: "span",
                      variant: "h2",
                    },
                  },
                ]}
              />
              <img src="/assets/svg/sectionHeadingArrowRight.svg" alt="Right Arrow" />
            </Stack>
            <StyledPara>
              Dive into a curated selection of images that resonate with your current interests.
              Discover photos that share themes, styles, and subjects.
            </StyledPara>
          </Box>
        )}
        {allAssetsData.length ? (
          <ImageList variant="masonry" gap={16} css={styles.imageListWrapper}>
            {allAssetsData.map((item) => (
              <ImageListItem
                key={item._id}
                css={styles.imageListItem}
                onClick={() => handleRedirectToDetailPage(item.assetUrl)}
              >
                <img src={transformImagePath(item.assetUrl)} alt="gallery-img" loading="lazy" />
              </ImageListItem>
            ))}
          </ImageList>
        ) : (
          <StyledPara textAlign="center">
            No images found for this tag. Explore other categories or check back soon as we
            continually update our gallery!
          </StyledPara>
        )}
      </Container>
    </SectionWrapper>
  );
}

export default GalleryImageList;
