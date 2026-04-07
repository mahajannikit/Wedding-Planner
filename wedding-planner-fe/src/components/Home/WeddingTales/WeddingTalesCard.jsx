import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { ImageSrc } from "@src/theme/Global.styles";
import { styles } from "./weddingTales.styles";

function WeddingTalesCard({ src, title, date, slug }) {
  const router = useRouter();

  const handleRedirect = () => {
    router.push(`${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${slug}`);
  };
  return (
    <Stack css={styles.cardWrapper} onClick={handleRedirect}>
      <Box css={styles.cardFrame}>
        <ImageSrc sx={{ backgroundImage: `url(${src})` }} />
      </Box>
      <Stack css={styles.cardTitle} className="venue-title" alignItems="center">
        <Typography variant="h2">{title}</Typography>
        <Typography variant="p5">{date}</Typography>
      </Stack>
    </Stack>
  );
}

export default WeddingTalesCard;
