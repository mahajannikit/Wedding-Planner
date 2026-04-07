import { Box, Stack, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { styles } from "./venues.styles";

function VenueCard({ src, title, href }) {
  const router = useRouter();

  const handleRedirectToVendorPage = () => {
    router.push(href);
  };
  return (
    <Stack css={styles.venueCardWrapper} onClick={handleRedirectToVendorPage}>
      <Box css={styles.venueFrame}>
        <img src={src} alt="wedding-venues" />
      </Box>
      <Stack css={styles.venueTitle} className="venue-title">
        <Typography variant="p4" textTransform="capitalize">
          {title}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default VenueCard;
