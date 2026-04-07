import React from "react";

import { Reviews } from "@mui/icons-material";

import { Box, Stack } from "@mui/material";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import moment from "moment";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import ReviewStar from "@src/components/Global/ReviewCount/ReviewCount";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import { RADIUS } from "@src/lib/constants/radius";
import { COLORS } from "@src/lib/constants/colors";
import { ROUTES } from "@src/lib/constants/routes";
import StyledModal from "../Modal/Modal";

function AdminReviewDetailModal({ reviewData, modalTitle, isOpen, isLoading, handleModalClose }) {
  const getUserName = () =>
    reviewData.user[0]
      ? `${reviewData.user[0].firstName} ${reviewData.user[0].lastName}`.toUpperCase()
      : "";
  const baseUrl = "http://localhost:3000";
  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleModalClose();
      }}
      icon={<Reviews color="primary" fontSize="small" />}
      hideCta
    >
      <Stack direction="column" spacing={2.5}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <LabelWithValueBox
            label="Review By"
            value={getUserName()}
            href={`${baseUrl}${ROUTES.ADMIN.USERS_CUSTOMERS}?_id=${reviewData.user[0]._id}`}
          />
          <Stack direction="row" alignItems="center" spacing={1}>
            <StyledPara opacity="0.6">{moment(reviewData.createdAt).fromNow()}</StyledPara>
            {/* <IconButton size="small" color="error" onClick={handleDeleteReview}>
              <Delete fontSize="small" />
            </IconButton> */}
          </Stack>
        </Stack>
        <LabelWithValueBox
          label="Vendor Name"
          href={`${baseUrl}${ROUTES.ADMIN.USERS_VENDORS}?_id=${reviewData.vendor[0]._id}`}
          value={reviewData?.vendor[0] ? reviewData?.vendor[0].businessName : ""}
        />
        <LabelWithValueBox label="Rating">
          <ReviewStar rating={reviewData?.reviewStar} />
        </LabelWithValueBox>
        <LabelWithValueBox label=" Message">
          <Box p={2} borderRadius={RADIUS.RADIUS_20} bgcolor={COLORS.GLOBAL.GRAY_05}>
            <ReadMore maxCharacterCount={200}>{reviewData?.reviewComment}</ReadMore>
          </Box>
        </LabelWithValueBox>
      </Stack>
    </StyledModal>
  );
}

export default AdminReviewDetailModal;
