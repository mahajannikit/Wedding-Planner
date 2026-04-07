import { Divider, Grid, Stack, Typography } from "@mui/material";
import React, { useMemo } from "react";
import Lists from "@src/components/Global/Lists/Lists";
import { useSelector } from "react-redux";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { generateRandomKey } from "@src/utils/generate.utils";
import { ROUTES } from "@src/lib/constants/routes";
import { VENUE_CATEGORY } from "@src/lib/constants/commonCategory.constants";

import { East } from "@mui/icons-material";
import { useRouter } from "next/router";
import { styles } from "../header.styles";

function VenuesMegaMenu() {
  const siteGlobals = useSelector(selectSiteGlobals);
  const router = useRouter();

  const venues = useMemo(() => {
    const venueCategory = siteGlobals?.vendorCategories?.find(
      (item) => item.categoryName === VENUE_CATEGORY.VENUES
    );

    const temp = venueCategory?.subCategory?.slice(0, 5)?.map((item) => ({
      id: item?._id,
      label: item?.subCategoryName,
      href: `${ROUTES.VENDOR.INDEX}${item?.subCategorySlug}`,
    }));

    if (venueCategory?.subCategory?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.vendorCategories]);

  const states = useMemo(() => {
    const temp = siteGlobals?.states?.slice(0, 5)?.map((item) => ({
      id: item._id,
      label: item.name,
      href: `${ROUTES.VENDOR.VENUES}?stateName=${item.abbreviation.toLowerCase()}`,
    }));

    if (siteGlobals?.states?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.states]);

  const cities = useMemo(() => {
    const temp = siteGlobals?.cities
      ?.filter((item) => item.isMetroCity)
      ?.slice(0, 5)
      .map((item) => ({
        id: item._id,
        label: item.name,
        href: `${ROUTES.VENDOR.VENUES}?cityName=${item.name.toLowerCase()}`,
      }));

    if (siteGlobals?.cities?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.cities]);

  const linksData = useMemo(
    () => [
      {
        heading: "By Type",
        links: venues,
      },

      {
        heading: "By States",
        links: states,
      },
      {
        heading: "By Cities",
        links: cities,
      },
    ],
    [cities, states, venues]
  );

  const handleBrowseAll = () => {
    router.push(ROUTES.VENDOR.VENUES);
  };

  return (
    <Stack direction="row" spacing={2}>
      <Grid container spacing={2} css={styles.megaMenuContentWrapper}>
        {linksData.map((data) => (
          <Grid item xs={4} key={data?.heading}>
            <Lists
              key={data?.heading}
              heading={data?.heading}
              links={data?.links}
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
      >
        <Typography variant="p3">
          Browse All
          <br />
          Venues
        </Typography>
        <East color="primary" />
      </Stack>
    </Stack>
  );
}

export default VenuesMegaMenu;
