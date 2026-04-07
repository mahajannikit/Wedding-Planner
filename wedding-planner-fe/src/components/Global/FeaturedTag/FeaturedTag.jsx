import { Stack, Typography } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import { styles } from "./featuredTag.styles";

function FeaturedTag({ customStyles }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={0.5}
      css={[styles.featuredTag, customStyles]}
    >
      <WorkspacePremiumIcon fontSize="small" />
      <Typography variant="p6">Featured</Typography>
    </Stack>
  );
}

export default FeaturedTag;
