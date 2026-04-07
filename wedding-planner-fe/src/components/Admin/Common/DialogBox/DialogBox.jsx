import {
  Backdrop,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
} from "@mui/material";
import React from "react";

function DialogBox({
  open,
  handleClose,
  title,
  content,
  submitHandler = null,
  loading = false,
  closeBtnLabel = "No",
  submitBtnLabel = "Yes",
}) {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title" textAlign="center">
        {title}
      </DialogTitle>
      {content && (
        <DialogContent sx={{ textAlign: "center" }}>
          <DialogContentText id="alert-dialog-description">{content}</DialogContentText>
        </DialogContent>
      )}
      <Divider />
      <DialogActions>
        <Button onClick={handleClose}>{closeBtnLabel}</Button>
        {submitHandler && (
          <Button onClick={submitHandler} autoFocus>
            {submitBtnLabel}
          </Button>
        )}
      </DialogActions>
      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
    </Dialog>
  );
}

export default DialogBox;
