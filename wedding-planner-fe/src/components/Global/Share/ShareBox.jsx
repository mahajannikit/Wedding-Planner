import { Divider, IconButton, Stack } from "@mui/material";
import { MailOutline, WhatsApp } from "@mui/icons-material";
import { useShareLink } from "@src/hooks/useShareLink";
import { globalStyles } from "@src/theme/Global.styles";
import { styles } from "./shareButton.styles";
import StyledPara from "../Mui/StyledPara";

function ShareBox({ url, description }) {
  const { shareViaFacebook, shareViaWhatsApp, shareViaEmail, shareViaTwitter } = useShareLink({
    postUrl: url,
    description,
  });

  return (
    <>
      <Divider />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 0 }}
        alignItems="center"
        justifyContent="space-between"
        css={globalStyles.headingWrapper}
      >
        <StyledPara variant="h2" fontWeight={500}>
          Share this post
        </StyledPara>
        <Stack spacing={2} direction="row" css={styles.shareStackWrapper}>
          <IconButton className="icon-button" onClick={shareViaFacebook}>
            <img src="/assets/svg/social/fb.svg" alt="facebook" />
          </IconButton>
          <IconButton className="icon-button" onClick={shareViaWhatsApp}>
            <WhatsApp />
          </IconButton>
          <IconButton className="icon-button" onClick={shareViaEmail}>
            <MailOutline />
          </IconButton>
          <IconButton className="icon-button" onClick={shareViaTwitter}>
            <img src="/assets/svg/social/twitter.svg" alt="twitter" />
          </IconButton>
        </Stack>
      </Stack>
      <Divider />
    </>
  );
}

export default ShareBox;
