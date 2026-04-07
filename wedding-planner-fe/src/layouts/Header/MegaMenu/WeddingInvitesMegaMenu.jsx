import { Grid, Stack } from "@mui/material";
import React, { useMemo } from "react";
import Lists from "@src/components/Global/Lists/Lists";
import { ROUTES } from "@src/lib/constants/routes";

import { styles } from "../header.styles";

function WeddingInvitesMegaMenu() {
  const linksData = useMemo(
    () => [
      {
        heading: "Wedding Invite Type",
        href: ROUTES.INVITES.INDEX,
        links: [
          { id: 1, label: "Video Template", href: ROUTES.INVITES.VIDEO_TEMPLATES },
          { id: 2, label: "Invitation Cards", href: ROUTES.INVITES.WEDDING_CARD },
          { id: 3, label: "Save the data template", href: ROUTES.INVITES.SAVE_THE_DATE },
        ],
      },
    ],
    []
  );

  return (
    <Stack direction="row" spacing={2}>
      <Grid container spacing={2}>
        {linksData.map((data) => (
          <Grid item xs={4} key={data?.heading}>
            <Lists
              heading={data?.heading}
              headingLink={data?.href}
              links={data?.links}
              customHeadingStyles={styles.venuesMegaMenuListHeading}
              customLinkStyles={styles.venuesMegaMenuListLinks}
            />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

export default WeddingInvitesMegaMenu;
