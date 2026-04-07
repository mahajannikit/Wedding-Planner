/* eslint-disable indent */
import { Box, Typography } from "@mui/material";
import { styles } from "../header.styles";
import VenuesMegaMenu from "./VenuesMegaMenu";
import VendorsMegaMenu from "./VendorsMegaMenu";
import GalleryMegaMenu from "./GalleryMegaMenu";
import WeddingTalesMegaMenu from "./WeddingTalesMegaMenu";
import BlogMegaMenu from "./BlogMegaMenu";
import WeddingInvitesMegaMenu from "./WeddingInvitesMegaMenu";

function MegaMenu({ whichMenu }) {
  const renderMenuChild = () => {
    switch (whichMenu) {
      case "venues":
        return <VenuesMegaMenu />;

      case "vendors":
        return <VendorsMegaMenu />;

      case "gallery":
        return <GalleryMegaMenu />;

      case "wedding tales":
        return <WeddingTalesMegaMenu />;

      case "blogs":
        return <BlogMegaMenu />;

      case "wedding invites":
        return <WeddingInvitesMegaMenu />;

      default:
        return <Typography variant="p6">Under Development</Typography>;
    }
  };
  return (
    <Box className="mega-menu" css={styles.megaMenu}>
      {renderMenuChild()}
    </Box>
  );
}

export default MegaMenu;
