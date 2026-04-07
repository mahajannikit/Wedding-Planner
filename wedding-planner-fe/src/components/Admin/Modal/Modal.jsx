import React from "react";
import { Modal, Box, Button, Typography, Stack, Divider, IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import { styles } from "./modal.styles";

function StyledModal({
  icon,
  modalTitle = "Modal",
  open,
  handleClose,
  handleSubmit,
  hideCta = false,
  children,
  customModalWrapperStyles,
  headingProps,
}) {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box css={[styles.modalWrapper, customModalWrapperStyles]}>
        {hideCta ? (
          <Stack direction="row" justifyContent="space-between">
            {icon ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                {icon}
                <Typography variant="h5" component="h3" lineHeight={1} {...headingProps}>
                  {modalTitle}
                </Typography>
              </Stack>
            ) : (
              <Typography textTransform="capitalize" variant="h5" component="h3" {...headingProps}>
                {modalTitle}
              </Typography>
            )}

            <IconButton color="primary" onClick={handleClose}>
              <Close />
            </IconButton>
          </Stack>
        ) : (
          <Typography variant="h5" component="h3" textAlign="center">
            {modalTitle}
          </Typography>
        )}

        <Divider sx={{ mb: 2 }} />
        <Box css={styles.contentWrapper}>
          {children}
          {!hideCta && (
            <Stack
              width="100%"
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mt={2}
            >
              <Button variant="outlined" onClick={handleClose}>
                Close
              </Button>
              <Button variant="contained" onClick={handleSubmit}>
                Submit
              </Button>
            </Stack>
          )}
        </Box>
      </Box>
    </Modal>
  );
}

export default StyledModal;
