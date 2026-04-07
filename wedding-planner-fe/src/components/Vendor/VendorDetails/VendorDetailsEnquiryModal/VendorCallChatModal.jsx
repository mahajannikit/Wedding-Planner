import { Call } from "@mui/icons-material";
import { Stack, Typography } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import { COLORS } from "@src/lib/constants/colors";
import { FONT_WEIGHT } from "@src/lib/constants/typography";
import { useRaiseQuery } from "@src/services/api/query.service";
import { useEffect } from "react";

// eslint-disable-next-line no-unused-vars
function VendorCallChatModal({ isOpen, handleClose, vendorData, userData }) {
  const { mutateAsync: raiseQuery } = useRaiseQuery();
  useEffect(() => {
    if (userData && vendorData) {
      raiseQuery({
        queryType: "call/chat",
        queryData: {
          message: `${userData.firstName} ${userData.lastName} has viewed your profile and wants to contact you.`,
        },
        userInfo: {
          userId: userData?._id,
          email: userData.email,
          communicationPreference: "number",
          phoneNumber: `+91${userData?.phoneNumber}`,
        },
        vendorInfo: vendorData?._id,
      });
    }
    return () => {};
  }, [raiseQuery, userData, vendorData]);

  return (
    <StyledModal
      modalTitle="Get in Touch"
      open={isOpen}
      handleClose={handleClose}
      hideCta
      icon={<Call color="primary" fontSize="small" />}
      headingProps={{
        variant: "h4",
      }}
    >
      <Stack>
        <Typography variant="p4">
          For any inquiries, please contact &nbsp;
          <Typography variant="span" fontWeight={FONT_WEIGHT.medium} color={COLORS.GLOBAL.PRIMARY1}>
            {vendorData?.businessName}
          </Typography>{" "}
          at &nbsp;
          <Typography variant="span" fontWeight={FONT_WEIGHT.medium} color={COLORS.GLOBAL.PRIMARY1}>
            +91 {vendorData?.phoneNumber}.
          </Typography>
        </Typography>
      </Stack>
    </StyledModal>
  );
}
export default VendorCallChatModal;
