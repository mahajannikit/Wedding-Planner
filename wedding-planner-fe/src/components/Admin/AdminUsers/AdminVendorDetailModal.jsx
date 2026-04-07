/* eslint-disable indent */
import { Chip, MenuItem, Select, Stack } from "@mui/material";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import moment from "moment";
import { chipStatusColor } from "@src/lib/constants/status";
import PersonIcon from "@mui/icons-material/Person";
import { useMemo } from "react";
import StyledModal from "../Modal/Modal";

function AdminVendorDetailModal({
  userDetailData,
  modalTitle,
  isOpen,
  isLoading,
  handleModalClose,
  handleStatusChange,
}) {
  const userData = useMemo(() => userDetailData, [userDetailData]);

  const handleVendorStatusChange = (value) => {
    handleStatusChange(userData._id, value);
  };
  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleModalClose();
      }}
      icon={<PersonIcon color="primary" fontSize="small" />}
      hideCta
    >
      <Stack direction="column" spacing={2.5}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <LabelWithValueBox label="Business Name" value={userData?.businessName || ""} />
          <Stack direction="row" alignItems="flex-end" spacing={1}>
            <Select
              size="small"
              value={userData.activeStatus || ""}
              onChange={(event) => {
                event.stopPropagation();
                handleVendorStatusChange(event.target.value);
              }}
              displayEmpty
              inputProps={{ "aria-label": "Without label" }}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </Stack>
        </Stack>
        {/* <LabelWithValueBox
          label="Business Category"
          value={userData?.categoryData[0]?.categoryName || ""}
        /> */}
        <LabelWithValueBox label="Vendor Joined" value={moment(userData.createdAt).fromNow()} />
        <LabelWithValueBox label="Email" value={userData?.email ? userData.email : ""} />
        <LabelWithValueBox label="Phone Number" value={userData.phoneNumber || "-"} />
        <LabelWithValueBox
          label="Email Verified"
          value={userData.isVerified ? "Verfied" : "Not verified"}
        />
        {/* <LabelWithValueBox label="Enquiry Count" value={userData.enquiryCount || 0} /> */}
        {/* <LabelWithValueBox label="Review Count" value={userData.reviewCount || 0} /> */}
        <LabelWithValueBox label="Subscription Status">
          <Chip
            label={userData.isSubscriptionActive ? "Active" : "Expired"}
            color={chipStatusColor[userData.isSubscriptionActive ? "active" : "inactive"]}
          />
        </LabelWithValueBox>
        <LabelWithValueBox
          label="Subscription Start Date"
          value={moment(userData.subscriptionStartDate).format("Do MMMM YYYY") || "-"}
        />
        <LabelWithValueBox
          label="Subscription Start Date"
          value={moment(userData.subscriptionEndDate).format("Do MMMM YYYY") || "-"}
        />
        <LabelWithValueBox label="User Status">
          <Chip
            label={userData.activeStatus}
            color={
              chipStatusColor[
                // eslint-disable-next-line no-nested-ternary
                userData.activeStatus === "pending"
                  ? "pending"
                  : userData.activeStatus === "active"
                  ? "active"
                  : "inactive"
              ]
            }
          />
        </LabelWithValueBox>
      </Stack>
    </StyledModal>
  );
}

export default AdminVendorDetailModal;
