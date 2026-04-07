import { Paper } from "@mui/material";
import React, { useMemo } from "react";
import { ImageSrc } from "@src/theme/Global.styles";
import { transformImagePath } from "@src/utils/commonFn";

import { ROUTES } from "@src/lib/constants/routes";

import { styles } from "./weddingTalesGrid.styles";
import WeddingTalesInfoBox from "../WeddingTalesInfoBox/WeddingTalesInfoBox";

function WeddingTalesGridCard({ thumbnail, groomName, brideName, cityDetails, slug }) {
  const detailPageUrl = `${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${slug}`;
  // const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const title = useMemo(() => `${groomName} & ${brideName}`, [brideName, groomName]);

  const weddingCity = useMemo(
    () => `${cityDetails?.name}, ${cityDetails?.state?.abbreviation}`,
    [cityDetails?.name, cityDetails?.state?.abbreviation]
  );

  return (
    <Paper css={styles.gridCardWrapper}>
      <ImageSrc
        css={styles.image}
        sx={{
          backgroundImage: `url(${transformImagePath(thumbnail)})`,
          backgroundPosition:  "center",
        }}
      />
      <WeddingTalesInfoBox
        title={title}
        city={weddingCity}
        href={detailPageUrl}
        customBoxStyle={styles.infoBox}
      />
    </Paper>
  );
}

export default WeddingTalesGridCard;
