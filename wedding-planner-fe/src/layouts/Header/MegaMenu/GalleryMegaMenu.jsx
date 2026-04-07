import { useMemo } from "react";
import { generateRandomKey } from "@src/utils/generate.utils";
import { Box, Divider, Stack, Typography } from "@mui/material";
import Lists from "@src/components/Global/Lists/Lists";
import { East } from "@mui/icons-material";
import { Masonry } from "@mui/lab";

import { useSelector } from "react-redux";
import { selectTags } from "@src/store/slices/siteGlobals";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";
import { styles } from "../header.styles";

function GalleryMegaMenu() {
  const tagsData = useSelector(selectTags);
  const router = useRouter();

  const tags = useMemo(
    () =>
      tagsData.map((tag) => {
        const temp = {
          header: tag.tagLabel,
          href: `${ROUTES.GALLERY.INDEX}${tag.tagSlug}`,
          links: tag?.subTags?.slice(0, 3)?.map((subTag) => ({
            label: subTag.subTagLabel,
            href: `${ROUTES.GALLERY.INDEX}${subTag.subTagSlug}`,
          })),
        };

        if (tag?.subTags?.length > 5) {
          temp.links.push({
            id: generateRandomKey(),
            label: "more...",
            href: `${ROUTES.GALLERY.INDEX}`,
          });
        }
        return temp;
      }),
    [tagsData]
  );

  const handleBrowseAll = () => {
    router.push(ROUTES.GALLERY.INDEX);
  };

  return (
    <Stack direction="row" spacing={2}>
      <Masonry columns={5} spacing={2} css={styles.megaMenuContentWrapper}>
        {tags.map((data) => (
          <Box key={generateRandomKey()}>
            <Lists
              key={data.header}
              heading={data.header}
              headingLink={data.href}
              links={data.links}
              customWrapperStyles={styles.megaMenuListWrapper}
              customHeadingStyles={styles.venuesMegaMenuListHeading}
              customLinkStyles={styles.venuesMegaMenuListLinks}
            />
          </Box>
        ))}
      </Masonry>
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
          Browse Gallery
        </Typography>
        <East color="primary" />
      </Stack>
    </Stack>
  );
}

export default GalleryMegaMenu;
