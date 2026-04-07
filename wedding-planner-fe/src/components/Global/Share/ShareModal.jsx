import { IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import { ContentCopy, MailOutline, WhatsApp } from "@mui/icons-material";
import { styles } from "./shareButton.styles";

function ShareModal({
  isOpen,
  handleClose,
  shareLink,
  copyUrl,
  handleEmail,
  handleWhatsApp,
  handleFacebook,
  handleTwitter,
}) {
  const closeModal = () => {
    handleClose();
  };
  return (
    <StyledModal hideCta modalTitle="Share Via" open={isOpen} handleClose={closeModal}>
      <Stack direction="column" spacing={2} p={1}>
        <TextField
          disabled
          value={shareLink || ""}
          fullWidth
          InputProps={{
            endAdornment: (
              <InputAdornment>
                <IconButton onClick={copyUrl}>
                  <ContentCopy color="primary" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          pt={2}
          css={styles.shareStackWrapper}
        >
          <IconButton className="icon-button" onClick={handleFacebook}>
            <img src="/assets/svg/social/fb.svg" alt="facebook" />
          </IconButton>
          <IconButton className="icon-button" onClick={handleWhatsApp}>
            <WhatsApp />
          </IconButton>
          <IconButton className="icon-button" onClick={handleEmail}>
            <MailOutline />
          </IconButton>
          <IconButton className="icon-button" onClick={handleTwitter}>
            <img src="/assets/svg/social/twitter.svg" alt="twitter" />
          </IconButton>
          {/* <IconButton component="a" href="/" className="icon-button">
            <img src="/assets/svg/social/insta.svg" alt="instagram" />
          </IconButton> */}
        </Stack>
      </Stack>
    </StyledModal>
  );
}

export default ShareModal;
