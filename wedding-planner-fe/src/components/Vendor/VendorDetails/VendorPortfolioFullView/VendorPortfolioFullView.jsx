import { ArrowBackIos } from "@mui/icons-material";
import { Container, IconButton, Stack } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import { SectionWrapper } from "@src/theme/Global.styles";
import { useRouter } from "next/router";
import { filterOutVendorPortfolio } from "@src/utils/commonFn";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import { getAllVendorPortfolioAssets } from "@src/services/api/assets.service";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef } from "react";
import VendorPortfolioFullViewGrid from "./VendorPortfolioFullViewGrid";
import { styles } from "./vendorPortfolioFullView.styles";

function VendorPortfolioFullView({ vendorId, vendorsAssets, totalCount, name, type }) {
  const router = useRouter();
  const containerRef = useRef(null);

  const fetchAssets = ({ pageParam }) =>
    getAllVendorPortfolioAssets({
      sourceId: vendorId,
      ...(type === PORTFOLIO_TYPE.PHOTOS ? { assetType: "image" } : {}),
      ...(type === PORTFOLIO_TYPE.VIDEOS ? { assetType: "video" } : {}),
      ...(type === PORTFOLIO_TYPE.ALBUM ? { byAlbum: true } : {}),
      limit: 10,
      page: pageParam,
    });

  const {
    data: assetData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["assets"],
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
          data: vendorsAssets,
          totalCount,
        },
      ],
      pageParams: [undefined],
    }),
  });

  // @Computed Data's:
  // Flatten the pages of reviews into a single array
  const allAssetsData = useMemo(
    () => assetData?.pages.flatMap((page) => page.data) || [],
    [assetData?.pages]
  );

  const data = useMemo(() => {
    const { allPhotos, photosByAlbum, videos } = filterOutVendorPortfolio(allAssetsData);

    return {
      [PORTFOLIO_TYPE.PHOTOS]: allPhotos,
      [PORTFOLIO_TYPE.ALBUM]: Object.keys(photosByAlbum),
      [PORTFOLIO_TYPE.VIDEOS]: videos,
      photosByAlbum,
    };
  }, [allAssetsData]);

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

  const redirectBack = () => {
    router.back();
  };

  return (
    <SectionWrapper as="section">
      <Container ref={containerRef}>
        <Stack direction="column" gap={4}>
          <Stack direction="row" alignItems="center" css={styles.headingWrapper}>
            <IconButton onClick={redirectBack}>
              <ArrowBackIos />
            </IconButton>
            <StyledText
              variant="h3"
              title={`${name} all ${type.toLowerCase()} (${totalCount})`}
              textTransform="capitalize"
              highlights={[
                {
                  text: name,
                  props: {
                    as: "span",
                    variant: "h3",
                  },
                },
              ]}
            />
          </Stack>
          <VendorPortfolioFullViewGrid
            portfolioType={type}
            data={data[type] || []}
            allAlbumData={data.photosByAlbum}
          />
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default VendorPortfolioFullView;
