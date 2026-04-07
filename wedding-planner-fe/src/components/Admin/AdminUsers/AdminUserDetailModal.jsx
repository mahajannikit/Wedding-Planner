
import { Button, Chip, Stack } from "@mui/material";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import moment from "moment";
import { chipStatusColor } from "@src/lib/constants/status";
import PersonIcon from "@mui/icons-material/Person";
import StyledModal from "../Modal/Modal";


function AdminUserDetailModal({ userData, modalTitle, isOpen, isLoading, handleModalClose,handleDeleteUser }) {
  const getUserName = () =>
    userData ? `${userData.firstName} ${userData.lastName}`.toUpperCase() : "";
  const handleDelete = ()=>{
    handleDeleteUser(userData._id,userData.isActive)
  } 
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
          <LabelWithValueBox label="User Name" value={getUserName()} />
          <Stack direction="row" alignItems="flex-end" spacing={1}>
            <Button size="samll" variant="contained" onClick={handleDelete} color={userData.isActive ? "error" : "primary"}>
              {userData.isActive ? "Block" : "Unblock"}
            </Button>
          </Stack>
        </Stack>

        <LabelWithValueBox label="User Joined" value={moment(userData.createdAt).fromNow()} />
        <LabelWithValueBox label="Email" value={userData?.email ? userData.email : ""} />
        <LabelWithValueBox label="Phone Number" value={userData.phoneNumber || "-"} />
        <LabelWithValueBox
          label="Email Verified"
          value={userData.isVerified ? "Verfied" : "Not verified"}
        />
        <LabelWithValueBox label="Reviews Count" value={userData.reviewCount || 0} />
        <LabelWithValueBox label="User Status">
          <Chip
            label={userData.isActive ? "Active" : "Inactive"}
            color={chipStatusColor[userData.isActive ? "active" : "inactive"]}
          />
        </LabelWithValueBox>
      </Stack>
    </StyledModal>
  );
}

export default AdminUserDetailModal;
