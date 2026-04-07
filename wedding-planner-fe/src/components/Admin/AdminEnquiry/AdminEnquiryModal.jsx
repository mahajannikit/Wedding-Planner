import React, { useMemo } from "react";
import {
  TextField,
  MenuItem,
  Stack,

} from "@mui/material";
import StyledModal from "../Modal/Modal";

function AdminEnquiryModal({ modalTitle, isOpen, handleClose, enquiryData }) {
  const userEnquiryData = useMemo(() => ({ ...enquiryData }), [enquiryData]);
  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        handleClose();
      }}
      hideCta
    >
      <Stack direction="column" rowGap={3}>
        <Stack direction="column" alignItems="center" rowGap={3}>
          {/* {!showOnlyBanner && (
        <UploadBox
          inputName="thumbnailFile"
          fileData={mainCategoryFormData.thumbnailFile}
          handleBannerChange={handleMainCategoryFormData}
          title="Click to upload thumbnail"
          recommendedSize="500px500px"
        />
      )} */}
        </Stack>
        <Stack direction="column" spacing={2}>
          <TextField
            readOnly
            label="Enquiry Type"
            value={userEnquiryData?.enquiryType || ""}
            fullWidth
            size="small"
          />
          <TextField
            readOnly
            label="User Name"
            value={userEnquiryData?.user || ""}
            // onChange={formik.handleChange}
          />
          <TextField
            readOnly
            label="Vendor Name"
            value={userEnquiryData?.vendor || ""}
            // onChange={formik.handleChange}
          />

          <TextField
            readOnly
            multiline
            label="Review Description"
            value={userEnquiryData?.enquiryComment || ""}
            // onChange={formik.handleChange}
          />
          <TextField
            readOnly
            label="Review Status"
            value={userEnquiryData?.resolvedStatus || ""}
            // onChange={formik.handleChange}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </Stack>
      </Stack>

      {/* {isOpen && (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={isLoading}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  )} */}
    </StyledModal>
  );
}

export default AdminEnquiryModal;
