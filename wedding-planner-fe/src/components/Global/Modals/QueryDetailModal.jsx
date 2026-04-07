/* eslint-disable indent */
import moment from "moment";
import { Box, Button, Stack } from "@mui/material";
import { Call, Mail } from "@mui/icons-material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import { QUERY_TYPE } from "@src/lib/constants/modalType.constants";
import ErrorService from "@src/services/errorService";

import { useSelector } from "react-redux";
import { selectUserRole } from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import StyledPara from "../Mui/StyledPara";
import { styles } from "./modal.styles";
import LabelWithValueBox from "../Mui/LabelWithValueBox";

function QueryDetailModal({
  enquiryData,
  modalTitle,
  isOpen,
  isLoading,
  handleModalClose,
  handleResolveQuery,
}) {
  const url = new URL(window.location.href);
  const user = useSelector(selectUserRole);
  // @Handlers
  const getUserName = () => {
    if (enquiryData.userData.length > 0) {
      return `${enquiryData.userData[0].firstName} ${enquiryData.userData[0].lastName}`.toUpperCase();
    }
    if (enquiryData.userInfo?.userName) {
      return enquiryData.userInfo?.userName.toUpperCase();
    }
    return "";
  };

  const getCtaButtonIcon = () =>
    enquiryData?.queryType === QUERY_TYPE.BOOKING ||
    enquiryData?.queryType === QUERY_TYPE.CALL_CHAT ? (
      <Mail />
    ) : (
      (enquiryData?.queryData === QUERY_TYPE.CALL_CHAT && <Call />) || null
    );

  const handleSendMailOrCall = async () => {
    if (
      enquiryData?.queryType === QUERY_TYPE.CALL_CHAT &&
      enquiryData?.userInfo?.communicationPreference === "number"
    ) {
      try {
        await navigator.clipboard.writeText(enquiryData?.userInfo?.phoneNumber);
        ErrorService.sendOkMessage("Phone Number Copied");
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Failed to copy:", err);
      }
    } else {
      window.open(
        `mailto:${
          enquiryData?.userInfo?.email
        }?subject=Response to your enquiry&body=Hello! ${getUserName()}`
      );
    }
  };

  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleModalClose();
      }}
      hideCta
      icon={<Mail color="primary" fontSize="small" />}
    >
      <Stack direction="column" spacing={2.5}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <LabelWithValueBox label="Enquiry By" value={getUserName()} />
          <StyledPara opacity="0.6">{moment(enquiryData.createdAt).fromNow()}</StyledPara>
        </Stack>
        <LabelWithValueBox label="Enquiry Type" value={enquiryData?.queryType} />
        {enquiryData?.queryType === QUERY_TYPE.CALL_CHAT && (
          <>
            <LabelWithValueBox
              label="Communication Preference"
              value={enquiryData?.userInfo?.communicationPreference}
            />

            {enquiryData?.userInfo?.communicationPreference === "email" && (
              <LabelWithValueBox label="Customer Email" value={enquiryData?.userInfo?.email} />
            )}
            {enquiryData?.userInfo?.communicationPreference === "number" && (
              <LabelWithValueBox
                label="Customer Number"
                value={enquiryData?.userInfo?.phoneNumber}
              />
            )}
          </>
        )}
        {(enquiryData?.queryType === QUERY_TYPE.BOOKING ||
          enquiryData?.queryType === QUERY_TYPE.CALL_CHAT) && (
          <>
            <LabelWithValueBox
              label="Vendor Name"
              value={enquiryData?.vendorData[0]?.businessName}
              href={`${url.origin}/vendors/vendor-details/${enquiryData?.vendorData[0]?.vendorSlug}`}
            />
            <LabelWithValueBox label="Vendor Email" value={enquiryData?.vendorData[0]?.email} />
            <LabelWithValueBox
              label="Vendor Phone Number"
              value={enquiryData?.vendorData[0]?.phoneNumber}
            />
          </>
        )}
        {(enquiryData?.queryType === QUERY_TYPE.BOOKING ||
          enquiryData?.queryType === QUERY_TYPE.SUPPORT) && (
          <>
            {enquiryData?.userInfo?.email && (
              <LabelWithValueBox label="Customer Email" value={enquiryData?.userInfo?.email} />
            )}
            {enquiryData?.userInfo?.phoneNumber && (
              <LabelWithValueBox
                label="Customer Number"
                value={enquiryData?.userInfo?.phoneNumber}
              />
            )}
          </>
        )}
        {enquiryData?.queryType === QUERY_TYPE.BOOKING && (
          <LabelWithValueBox
            label="Requested Service"
            value={enquiryData?.queryData?.serviceType}
          />
        )}
        {enquiryData?.queryType === QUERY_TYPE.BOOKING && (
          <LabelWithValueBox
            label="Event Date & Time"
            value={moment(enquiryData?.queryData?.eventDateTime)
              .tz("Asia/Kolkata")
              .format("dddd, MMMM Do YYYY, h:mm:ss a")}
          />
        )}
        <LabelWithValueBox label=" Message">
          <Box css={styles.queryModalMessageBox}>
            <StyledPara>{enquiryData?.queryData?.message || ""}</StyledPara>
          </Box>
        </LabelWithValueBox>
      </Stack>
      <Stack direction="row" justifyContent="flex-end" pt={4}>
        {user !== userType.ADMIN && (
          <Button variant="outlined" startIcon={getCtaButtonIcon()} onClick={handleSendMailOrCall}>
            Send Mail
          </Button>
        )}
        <Button
          variant="contained"
          disabled={enquiryData?.resolvedStatus}
          onClick={handleResolveQuery}
        >
          {enquiryData?.resolvedStatus ? "Resolved" : " Resolve Enquiry"}
        </Button>
      </Stack>
    </StyledModal>
  );
}

export default QueryDetailModal;
