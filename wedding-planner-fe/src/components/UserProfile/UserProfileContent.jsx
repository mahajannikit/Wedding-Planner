import { Box, Button, Container, Paper, Stack, useMediaQuery } from "@mui/material";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useDispatch, useSelector } from "react-redux";
import {
  selectUserData,
  toggleChangePasswordModal,
  updateUserState,
} from "@src/store/slices/auth.slice";
import { useState } from "react";
import { useUpdateUser } from "@src/services/api/users.service";
import moment from "moment";
import { transformImagePath } from "@src/utils/commonFn";
import StyledText from "../Global/Mui/StyledText";
import UserAvatar from "../Global/Mui/UserAvatar";
import LabelWithValueBox from "../Global/Mui/LabelWithValueBox";
import { styles } from "./userProfile.styles";

function UserProfileContent() {
  const { mutateAsync: updateUser, isPending: updateUserLoading } = useUpdateUser();

  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const userData = useSelector(selectUserData);
  const dispatch = useDispatch();

  const [previewDP, setPreviewDP] = useState(() => {
    if (userData?.profileImage) {
      return transformImagePath(userData?.profileImage);
    }
    return null;
  });

  const openChangePasswordModal = () => {
    dispatch(toggleChangePasswordModal(true));
  };

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("profileImage", file);
      const response = await updateUser({
        id: userData._id,
        body: formData,
      });
      if (response) {
        dispatch(updateUserState(response));
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewDP(reader.result);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <SectionWrapper as="section">
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={isSDown ? "flex-start" : "center"}
          gap={isSDown ? 1 : 2}
          width="100%"
          css={globalStyles.headingWrapper}
          mb={4}
        >
          {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
          <StyledText
            variant="h2"
            title="my profile"
            textTransform="capitalize"
            textAlign="center"
            highlights={[
              {
                text: "profile",
                props: {
                  as: "span",
                  variant: "h2",
                  textAlign: "center",
                },
              },
            ]}
            showArrow={isSDown}
          />
          {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
        </Stack>
        <Stack
          component={Paper}
          elevation={2}
          direction="column"
          spacing={2}
          justifyContent="center"
          alignItems="center"
          css={styles.profileCard}
        >
          <UserAvatar
            isLoading={updateUserLoading}
            imagePreview={previewDP}
            handleImageChange={handleImageChange}
            isCircle
          />
          <LabelWithValueBox
            label="Member Sinced"
            value={moment(userData?.createdAt).fromNow()}
            variant="p6"
            textAlign="center"
          />
          <LabelWithValueBox
            label="First Name"
            value={userData?.firstName}
            customWrapperStyles={styles.labelBoxStyles}
            customParaStyles={styles.labelParaStyles}
          />
          <LabelWithValueBox
            label="Last Name"
            value={userData?.lastName}
            customWrapperStyles={styles.labelBoxStyles}
            customParaStyles={styles.labelParaStyles}
          />
          <LabelWithValueBox
            label="Email"
            value={userData?.email}
            customWrapperStyles={styles.labelBoxStyles}
            customParaStyles={styles.labelParaStyles}
          />
          <LabelWithValueBox
            label="Number"
            value={`+91 ${userData?.phoneNumber}`}
            customWrapperStyles={styles.labelBoxStyles}
            customParaStyles={styles.labelParaStyles}
          />
          <Box width="100%">
            <Button variant="outlined" size="small" onClick={openChangePasswordModal}>
              Change Password
            </Button>
          </Box>
        </Stack>
      </Container>
    </SectionWrapper>
  );
}

export default UserProfileContent;
