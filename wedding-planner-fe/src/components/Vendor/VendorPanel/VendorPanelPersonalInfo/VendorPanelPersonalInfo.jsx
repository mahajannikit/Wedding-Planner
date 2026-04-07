import AdminVendorPersonalInfoForm from "@src/components/Admin/AdminModal/AdminVendorEditModal/AdminVendorPersonalInfoForm";
import StyledTabs from "@src/components/Global/Mui/StyledTabs";
import TabPanel from "@src/components/Global/Mui/TabPanel";
import VendorQuestionsForm from "@src/components/Global/Vendor/VendorQuestionsForm";
import { VendorPanelSectionWrapper } from "@src/theme/Global.styles";
import { useMemo, useState } from "react";
import { Collections, Edit, Info, Person } from "@mui/icons-material";

import { Box, Button, Divider, LinearProgress, Stack, Tooltip, Typography } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { useDispatch, useSelector } from "react-redux";
import { selectUserData, updateUserState } from "@src/store/slices/auth.slice";

import {
  extractDigitAndSuffix,
  haveArraysChanged,
  isFormDataEmpty,
  mapAnswersToQuestions,
} from "@src/utils/commonFn";
import ErrorService from "@src/services/errorService";
import { useUpdateVendor } from "@src/services/api/users.service";
import Loading from "@src/components/Global/Loading/Loading";
import { selectQuestions, selectVendorData } from "@src/store/slices/vendorsData.slice";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";
import { useError } from "@src/hooks/useError";
import { useVendorProfileCompletionPercentage } from "@src/hooks/useVendorProfileCompletionPercentage";

import { styles } from "./vendorPanelPersonalInfo.styles";
import VendorPanelPersonalInfoCard from "./VendorPanelPersonalInfoCard";
import VendorPortfolio from "../../VendorPortfolio/VendorPortfolio";

const tabsData = [
  {
    label: "Personal Info",
    icon: <Person />,
  },
  {
    label: "Additional Info",
    icon: <Info />,
  },
  {
    label: "Portfolio",
    icon: <Collections />,
  },
];

function VendorPanelPersonalInfo({ error }) {
  useError(error);
  useVendorProfileCompletionPercentage();

  // @ API Fns
  const { mutateAsync: updateVendor, isPending: updateVendorLoading } = useUpdateVendor();
  const vendorData = useSelector(selectVendorData);
  const { profileCompletedPercentage, reviews } = vendorData;
  const questions = useSelector(selectQuestions);
  const [allowEdit, setAllowEdit] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector(selectUserData);

  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const { mainServiceQuestions, subServiceQuestions, otherQuestions } = useMemo(() => {
    const queWithAns = mapAnswersToQuestions(questions, user?.additionalQA);
    const mainQue = queWithAns.filter(
      (question) => question.questionCategory === QUESTION_CATEGORY.MAIN_SERVICES
    );
    const subQue = queWithAns.filter(
      (question) => question.questionCategory === QUESTION_CATEGORY.SUB_SERVICES
    );
    const otherQue = queWithAns.filter(
      (question) => question.questionCategory === QUESTION_CATEGORY.OTHERS
    );
    return {
      mainServiceQuestions: mainQue,
      subServiceQuestions: subQue,
      otherQuestions: otherQue,
    };
  }, [questions, user?.additionalQA]);

  const handlePersonalInfoSave = async (data) => {
    const formData = new FormData();

    const editableFields = [
      "contactPersonName",
      "websiteLink",
      "facebookURL",
      "igURL",
      "youtubeURL",
      "aboutVendor",
      "exactAddress",
    ];

    editableFields.forEach((key) => {
      if (data[key] && user[key] !== data[key]) {
        formData.append(key, data[key]);
      }
    });

    if (
      (data?.otherCities && user?.otherCities?.length !== data?.otherCities?.length) ||
      haveArraysChanged(user?.otherCities, data?.otherCities)
    ) {
      formData.append("otherCities", data.otherCities);
    }

    if (data.questions) {
      const temp = data.questions.map((que) => ({
        questionId: que._id,
        answer: que.answer,
      }));
      const mainServicePriceQuestion = data.questions.filter(
        (que) =>
          que.questionLabel ===
          "What is the price for your most frequently booked service for a single day?"
      );
      formData.append(
        "mainServicePrice",
        extractDigitAndSuffix(mainServicePriceQuestion[0]?.answer).digit
      );
      formData.append("additionalQA", JSON.stringify(temp));
    }

    if (!isFormDataEmpty(formData)) {
      const response = await updateVendor({
        id: user._id,
        body: formData,
      });
      if (response) {
        dispatch(updateUserState(response));
      }
    } else {
      ErrorService.sendErrorMessage("No data to update");
    }
    setAllowEdit(false);
  };

  return (
    <VendorPanelSectionWrapper component="section">
      <StyledTabs
        tabs={tabsData}
        tabValue={tabValue}
        handleTabChange={handleTabChange}
        areaLabel="vendor-tabs"
        variant="fullWidth"
        customTabWrapperStyles={styles.tabsWrapper}
      />

      <TabPanel value={tabValue} index={0} areaLabel="vendor-tabs" css={styles.tabPanelWrapper}>
        <Stack direction="column" spacing={4}>
          <VendorPanelPersonalInfoCard {...user} reviews={reviews} />
          <Divider />
          <Stack direction="column" spacing={2}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              spacing={2}
            >
              <Box>
                <Typography variant="p5">Boost Your Profile to 100%</Typography>
                <StyledPara variant="p6">
                  Currently at {profileCompletedPercentage}% - Complete your profile for better
                  visibility.
                </StyledPara>
              </Box>
              <Button
                onClick={() => setAllowEdit(true)}
                variant="outlined"
                size="small"
                startIcon={<Edit fontSize="small" />}
              >
                Edit Profile
              </Button>
            </Stack>

            <Tooltip title={`${profileCompletedPercentage}%`} placement="top" arrow>
              <LinearProgress
                variant="determinate"
                color="secondary"
                value={profileCompletedPercentage}
                css={styles.userReviewCountBar}
              />
            </Tooltip>
          </Stack>
          <AdminVendorPersonalInfoForm
            initialData={user}
            handleSaveEdits={handlePersonalInfoSave}
            hideNonEditableFields
            allDisabled={!allowEdit}
          />
        </Stack>
      </TabPanel>

      <TabPanel value={tabValue} index={1} areaLabel="vendor-tabs" css={styles.tabPanelWrapper}>
        <VendorQuestionsForm
          mainQueArr={mainServiceQuestions}
          subQueArr={subServiceQuestions}
          otherQueArr={otherQuestions}
          isDisabled={false}
          handleSaveEdits={handlePersonalInfoSave}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2} areaLabel="vendor-tabs" css={styles.tabPanelWrapper}>
        <VendorPortfolio />
      </TabPanel>
      <Loading isOpen={updateVendorLoading} />
    </VendorPanelSectionWrapper>
  );
}

export default VendorPanelPersonalInfo;
