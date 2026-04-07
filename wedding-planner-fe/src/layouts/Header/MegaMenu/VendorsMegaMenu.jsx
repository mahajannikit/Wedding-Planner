import { Masonry } from "@mui/lab";
import { useMemo } from "react";
import { Box, Divider, Stack, Typography } from "@mui/material";
import Lists from "@src/components/Global/Lists/Lists";
import { useSelector } from "react-redux";
import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import { ROUTES } from "@src/lib/constants/routes";
import { East } from "@mui/icons-material";
import { useRouter } from "next/router";
import { generateRandomKey } from "@src/utils/generate.utils";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { VENUE_CATEGORY } from "@src/lib/constants/commonCategory.constants";
import { styles } from "../header.styles";

function VendorsMegaMenu() {
  const vendorCategories = useSelector(selectVendorCategories);
  const router = useRouter();

  const weddingVendors = useMemo(() => {
    if (!vendorCategories?.length) {
      return [];
    }
    let categories = vendorCategories.map((ctg) => {
      const temp = {
        id: ctg._id,
        heading: ctg.categoryName,
        href: `${ROUTES.VENDOR.INDEX}${ctg.categorySlug}`,
        links: ctg?.subCategory?.slice(0, 5)?.map((item) => ({
          label: item.subCategoryName,
          href: `${ROUTES.VENDOR.INDEX}${item.subCategorySlug}`,
        })),
      };

      if (ctg?.subCategory?.length > 5) {
        temp.links.push({
          id: generateRandomKey(),
          label: "more...",
          href: `${ROUTES.VENDOR.INDEX}`,
        });
      }

      return temp;
    });

    const venuesData = categories.find((item) => item.heading === VENUE_CATEGORY.VENUES);

    categories = categories.filter((item) => item.heading !== VENUE_CATEGORY.VENUES);
    categories.splice(0, 0, venuesData);
    return categories;
  }, [vendorCategories]);

  const handleBrowseAll = () => {
    router.push(ROUTES.VENDOR.INDEX);
  };

  return (
    <Stack direction="row" spacing={2}>
      {weddingVendors?.length ? (
        <Masonry columns={5} spacing={2} css={styles.megaMenuContentWrapper}>
          {weddingVendors.map((data) => (
            <Box key={generateRandomKey()}>
              <Lists
                heading={data?.heading}
                headingLink={data?.href}
                links={data?.links}
                customWrapperStyles={styles.megaMenuListWrapper}
                customHeadingStyles={styles.venuesMegaMenuListHeading}
                customLinkStyles={styles.venuesMegaMenuListLinks}
              />
            </Box>
          ))}
        </Masonry>
      ) : (
        <StyledPara color="primary" textAlign="center" css={styles.megaMenuContentWrapper}>
          No Categories in system right now !!
        </StyledPara>
      )}

      <Divider orientation="vertical" flexItem mx={2} />
      <Stack
        onClick={handleBrowseAll}
        direction="column"
        css={styles.joinUsCard}
        alignItems="center"
        justifyContent="center"
        spacing={1}
        padding={2}
      >
        <Typography variant="p3">
          Browse All
          <br />
          Vendors
        </Typography>
        <East color="primary" />
      </Stack>
    </Stack>
  );
}

export default VendorsMegaMenu;
