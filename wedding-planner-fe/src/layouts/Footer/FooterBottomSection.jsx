import { Box, Divider, IconButton, Stack, Typography, useMediaQuery } from "@mui/material";
import React, {  useState } from "react";
import { styles } from "./footer.Styles";
import TermsAndConditionModal from "./TermsAndConditionModal";

function FooterBottomSection() {
  const [termsModal, setTermsModal] = useState(false);

  const isMobileOrLarger = useMediaQuery((theme) => theme.breakpoints.up("sm"));

  const handleTermsModal = () => {
    setTermsModal(!termsModal);
  };

  return (
    <Box>
      <Divider />
      <Stack
        direction={isMobileOrLarger ? "row" : "column"}
        spacing={isMobileOrLarger ? 0 : 1}
        justifyContent="space-between"
        alignItems="center"
        css={styles.footerBottomWrapper}
      >
        <Stack direction="row" spacing={4}>
          <Typography onClick={handleTermsModal} component="a" href="#"  variant="p5">
            Terms & Conditions
          </Typography>
          <Typography component="a" href="" variant="p5">
            Privacy Policy
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2}>
          <IconButton
            component="a"
            target="_blank"
            href="https://www.facebook.com/profile.php?id=61556390157838&mibextid=ZbWKwL"
            className="icon-button"
          >
            <img src="/assets/svg/social/fb.svg" alt="facebook" />
          </IconButton>
          <IconButton
            component="a"
            href="https://www.instagram.com/7vowswedindia?igsh=MTV1MDRyajZuY2psMA=="
            target="_blank"
            className="icon-button"
          >
            <img src="/assets/svg/social/insta.svg" alt="instagram" />
          </IconButton>
          <IconButton
            component="a"
            target="_blank"
            href="https://www.linkedin.com/in/7-vows-wed-0a860930a?lipi=urn:li:page:d_flagship3_profile_view_base_contact_details;mtAYetczTWGHbOydjPhK6g=="
            className="icon-button"
          >
            <img src="/assets/svg/social/linkedin.svg" alt="linkedin" />
          </IconButton>
          <IconButton
            component="a"
            target="_blank"
            href="https://twitter.com/7vowswed"
            className="icon-button"
          >
            <img src="/assets/svg/social/twitter.svg" alt="twitter" />
          </IconButton>
        </Stack>
      </Stack>
      {termsModal && (
        <TermsAndConditionModal isOpen={termsModal} handleClose={handleTermsModal} />
      )}
    </Box>
  );
}

export default FooterBottomSection;
