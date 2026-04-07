import { useCallback, useEffect, useMemo, useState } from "react";
import Loading from "@src/components/Global/Loading/Loading";
import StyledTabs from "@src/components/Global/Mui/StyledTabs";
import TabPanel from "@src/components/Global/Mui/TabPanel";
import VendorQuestionsForm from "@src/components/Global/Vendor/VendorQuestionsForm";

import { filterOutVendorPortfolio, mapAnswersToQuestions } from "@src/utils/commonFn";
import { getVendorAllDataAPI } from "@src/services/api/siteGlobal.service";

import VendorPortfolioGrid from "@src/components/Vendor/VendorPortfolio/VendorPortfolioGrid";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import {
  createVendorPortfolio,
  getAllVendorPortfolioAssets,
} from "@src/services/api/assets.service";
import { Button, Stack } from "@mui/material";
import AddAssetPortfolioModal from "@src/components/Vendor/VendorPortfolio/VendorPortfolioAddModal";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";

import StyledModal from "../../Modal/Modal";
import { styles } from "./adminModal.styles";
import PersonalInfoForm from "./AdminVendorPersonalInfoForm";

const tabsData = [
  {
    label: "Personal Info",
  },
  {
    label: "Questions",
  },
  {
    label: "Portfolio",
  },
  {
    label: "Subscription History",
  },
];

function AdminVendorEditModal({
  initialData,
  isOpen,
  handleModalClose,
  submitDataToParentHandler,
  isLoading,
}) {
  const [isAddAssetsModalOpen, setIsAddAssetsModalOpen] = useState(false);
  const [loading, setLoading] = useState();
  const [vendorsData, setVendorData] = useState({
    questions: [],
    portfolio: [],
    albumsName: [],
  });
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const toggleAssetModalOpen = () => setIsAddAssetsModalOpen((prev) => !prev);

  const portfolioRefresh = async () => {
    // Todo need to implement skeleton loading
    const response = await getAllVendorPortfolioAssets({
      sourceId: initialData._id,
    });
    if (response) {
      const { allAssets, photosByAlbum } = filterOutVendorPortfolio(response?.data);
      setVendorData((prev) => ({
        ...prev,
        portfolio: allAssets,
        albumsName: Object.keys(photosByAlbum),
      }));
    }
  };

  const fetchQuestionsWithVendorCategoryId = useCallback(async () => {
    setLoading(true);
    const response = await getVendorAllDataAPI({
      userId: initialData?._id,
      vendorCategoryId: [initialData?.category, ...(initialData?.subCategory || [])],
    });
    if (response?.code) {
      const { allAssets, photosByAlbum } = filterOutVendorPortfolio(
        response?.result?.portfolio?.allAssets || []
      );
      setVendorData({
        questions: response?.result?.questions || [],
        portfolio: allAssets,
        albumsName: Object.keys(photosByAlbum),
      });
    }
    setLoading(false);
  }, [initialData]);

  const { mainServiceQuestions, subServiceQuestions, otherQuestions } = useMemo(() => {
    const queWithAns = mapAnswersToQuestions(vendorsData.questions, initialData?.additionalQA);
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
  }, [initialData?.additionalQA, vendorsData.questions]);

  const handleSaveEdits = async (data) => {
    const result = await submitDataToParentHandler({ ...data });
    if (result) {
      handleModalClose();
    }
  };

  const handleSubmit = async (data) => {
    setLoading(true);
    const dataKeys = Object.keys(data);
    let response = null;
    if (dataKeys.length > 0) {
      const formData = new FormData();

      dataKeys.forEach((key) => {
        if (key === "fileData") {
          data.fileData.forEach((file) => {
            formData.append("fileData", file);
          });
        }
        if (key === "tags") {
          formData.append("tags", JSON.stringify(data.tags));
        } else {
          formData.append(key, data[key]);
        }
      });
      response = await createVendorPortfolio(formData, initialData?._id);
    }
    setLoading(false);
    return response;
  };

  useEffect(() => {
    fetchQuestionsWithVendorCategoryId();
  }, [fetchQuestionsWithVendorCategoryId]);

  return (
    <StyledModal
      modalTitle="Edit Vendor Details"
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleModalClose();
      }}
      customModalWrapperStyles={styles.adminVendorEditModalWrapper}
      hideCta
    >
      <StyledTabs
        tabs={tabsData}
        tabValue={tabValue}
        handleTabChange={handleTabChange}
        areaLabel="vendor-tabs"
        variant="fullWidth"
      />

      <TabPanel value={tabValue} index={0} areaLabel="vendor-tabs" css={styles.tabPanel}>
        <PersonalInfoForm initialData={initialData} handleSaveEdits={handleSaveEdits} />
      </TabPanel>

      <TabPanel value={tabValue} index={1} areaLabel="vendor-tabs" css={styles.tabPanel}>
        <VendorQuestionsForm
          mainQueArr={mainServiceQuestions}
          subQueArr={subServiceQuestions}
          otherQueArr={otherQuestions}
          handleSaveEdits={handleSaveEdits}
        />
      </TabPanel>

      <TabPanel value={tabValue} index={2} areaLabel="vendor-tabs" css={styles.tabPanel}>
        <Stack
          mt={2}
          pb={2}
          direction="row"
          justifyContent="flex-end"
          onClick={toggleAssetModalOpen}
        >
          <Button size="small" variant="outlined">
            Upload Assets
          </Button>
        </Stack>
        <VendorPortfolioGrid
          portfolioType={PORTFOLIO_TYPE.PHOTOS}
          data={vendorsData?.portfolio || []}
          fetcher={portfolioRefresh}
          initialDataCount={50}
          showAllAssets
        />
      </TabPanel>

      <TabPanel value={tabValue} index={3} areaLabel="vendor-tabs">
        Subscription History
      </TabPanel>

      {isOpen && <Loading isOpen={isLoading || loading} />}
      <AddAssetPortfolioModal
        loading={loading}
        isAddAssetsModalOpen={isAddAssetsModalOpen}
        handleModalClose={toggleAssetModalOpen}
        handleModalSubmit={handleSubmit}
        fetcher={portfolioRefresh}
        albumNames={vendorsData.albumsName}
      />
    </StyledModal>
  );
}

export default AdminVendorEditModal;
