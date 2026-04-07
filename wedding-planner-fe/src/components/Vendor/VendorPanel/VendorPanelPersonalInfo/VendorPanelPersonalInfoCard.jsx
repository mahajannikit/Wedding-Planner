/* eslint-disable indent */
import { Box, Grid, Stack, Typography } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledChip from "@src/components/Global/Mui/StyledChip";
import { Add, Call, Email, LocationOn, Schedule } from "@mui/icons-material";
import ReviewStar from "@src/components/Global/ReviewCount/ReviewCount";
import UserAvatar from "@src/components/Global/Mui/UserAvatar";

import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { useMemo, useState } from "react";
import { useUpdateVendor } from "@src/services/api/users.service";
import { updateUserState } from "@src/store/slices/auth.slice";
import { transformImagePath } from "@src/utils/commonFn";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { styles } from "./vendorPanelPersonalInfo.styles";

function TextWithIcon({ label, Icon, children }) {
  return (
    <Stack direction="row" alignItems="center" spacing={0.5}>
      {!children && <Icon fontSize="small" color="primary" />}

      <StyledPara variant="p6" opacity="0.5">
        {label}
      </StyledPara>
      {children}
    </Stack>
  );
}

function VendorPanelPersonalInfoCard({
  _id,
  businessName,
  activeStatus,
  profileImage,
  category,
  state,
  city,
  phoneNumber,
  email,
  isSubscriptionActive,
  subscriptionEndDate,
  updatedAt,
  createdAt,
  reviews,
}) {
  const { mutateAsync: updateVendor, isPending: updateVendorLoading } = useUpdateVendor();

  const siteGlobals = useSelector(selectSiteGlobals);

  const dispatch = useDispatch();
  const [previewDP, setPreviewDP] = useState(() => {
    if (profileImage) {
      return transformImagePath(profileImage);
    }
    return null;
  });

  const { vendorCategoryName, stateName, cityName } = useMemo(
    () => ({
      vendorCategoryName:
        siteGlobals?.vendorCategories?.find((item) => item._id === category)?.categoryName ||
        "Vendor-Category",
      stateName: siteGlobals?.states?.find((item) => item._id === state)?.name || "State",
      cityName: siteGlobals?.cities?.find((item) => item._id === city)?.name || "City",
    }),
    [category, city, siteGlobals?.cities, siteGlobals?.states, siteGlobals?.vendorCategories, state]
  );

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("profileImage", file);
      const response = await updateVendor({
        id: _id,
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
    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="flex-start">
      <UserAvatar
        isLoading={updateVendorLoading}
        imagePreview={previewDP}
        handleImageChange={handleImageChange}
        isCircle={false}
      />
      <Grid container justifyContent="space-between" gap={{ xs: 2, sm: 0 }}>
        <Grid item xs={12} sm={6}>
          <Stack direction="column" spacing={2} alignItems="flex-start" justifyContent="flex-start">
            <Box>
              <Typography variant="p4" fontWeight={500} gutterBottom>
                {businessName}
              </Typography>
              <StyledChip label={vendorCategoryName} />
            </Box>
            <TextWithIcon label={phoneNumber} Icon={Call} />
            <TextWithIcon label={email} Icon={Email} />
            <TextWithIcon label={`${cityName}, ${stateName}`} Icon={LocationOn} />
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Stack
            direction="column"
            spacing={2}
            alignItems={{ xs: "flex-start", sm: "flex-end" }}
            justifyContent={{ xs: "flex-start", sm: "flex-end" }}
          >
            <TextWithIcon
              label={`Added on ${moment(createdAt).format("Do MMM YYYY")}`}
              Icon={Add}
            />
            <TextWithIcon
              label={`Last Updated on ${moment(updatedAt).format("Do MMM YYYY")}`}
              Icon={Schedule}
            />
            <TextWithIcon label="Status: ">
              <StyledChip
                label={activeStatus}
                customStyles={[
                  styles.tag,
                  activeStatus === "inactive" && styles.tagInactive,
                  activeStatus === "pending" && styles.tagPending,
                ]}
              />
            </TextWithIcon>
            <Stack direction={{ xs: "row", sm: "column" }} spacing={{ xs: 0.5, sm: 0 }}>
              <StyledPara variant="p6" opacity="0.5">
                Subscription Status:
              </StyledPara>
              <StyledPara variant="p6" fontWeight="bold">
                {isSubscriptionActive
                  ? `Valid till ${moment(subscriptionEndDate)
                      .tz("Asia/Kolkata")
                      .format("Do MMM YYYY")}`
                  : "Inactive"}
              </StyledPara>
            </Stack>
            <ReviewStar
              rating={(reviews?.averageRating && reviews?.averageRating[0]?.averageReview) || 0}
              reviewCount={reviews?.totalCount}
            />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}

export default VendorPanelPersonalInfoCard;
