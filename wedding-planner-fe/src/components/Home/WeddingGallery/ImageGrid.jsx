/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable indent */
import Box from "@mui/material/Box";
import { Grid, Skeleton } from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useGetAllAssets } from "@src/services/api/assets.service";
import { transformImagePath } from "@src/utils/commonFn";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { styles } from "./weddingGallery.styles";

export default function ImageGrid() {
  const router = useRouter();
  const { data: allTagsData, isLoading: allTagsLoading } = useGetAllAssets(
    {
      limit: 4,
      page: 1,
      sortOn: "views",
    },
    {
      assetType: "image",
    }
  );

  const handleRedirectToDetailPage = (assetUrl) => {
    const normalizedPath = assetUrl.replace(/\\/g, "/");
    const parts = normalizedPath.split("/");
    router.push(`${ROUTES.GALLERY.ASSET_DETAILS}/${parts.pop()}`);
  };

  return (
    <Box
      css={{
        ...styles.galleryWrapper,
        display: "flex",
        justifyContent: "center", // Center the Grid container horizontally
      }}
    >
      <Grid container spacing={2} maxWidth="xl">
        {allTagsLoading
          ? new Array(10).fill("loading").map(() => (
              <Grid item xs={6} sm={3} key={generateRandomKey()}>
                <div>
                  <Skeleton variant="rounded" width={250} height={250} />
                </div>
              </Grid>
            ))
          : allTagsData?.data.map((item) => (
              <Grid item xs={6} sm={3} key={generateRandomKey()}>
                <div
                  css={styles.imageItem}
                  onClick={() => handleRedirectToDetailPage(item?.assetUrl)}
                >
                  <img src={transformImagePath(item?.assetUrl)} alt="asset" loading="lazy" />
                </div>
              </Grid>
            ))}
      </Grid>
    </Box>
  );
}
