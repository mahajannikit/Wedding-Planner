/* eslint-disable indent */
import { useMemo, useState } from "react";
import { Container, Divider } from "@mui/material";
import StyledTabs from "@src/components/Global/Mui/StyledTabs";
import { SectionWrapper } from "@src/theme/Global.styles";
import { Collections, List, Mail, Person, Reviews } from "@mui/icons-material";
import moment from "moment";
import { mapAnswersToQuestions } from "@src/utils/commonFn";
import { QUESTION_CATEGORY } from "@src/lib/constants/questions.constants";

import { styles } from "./vendorDetailsContent.styles";
import VendorDetailsGallery from "./VendorDetailsGallery";
import VendorDetailsServices from "./VendorDetailsServices";
import VendorDetailsAbout from "./VendorDetailsAbout";
import VendorReviews from "../../VendorReviews/VendorReviews";

function VendorDetailsContentSection({
  vendorData,
  reviews,
  totalCount,
  averageRating,
  reviewDistribution,
}) {
  const [tabValue, setTabValue] = useState(0);
  const [showScrollToTopTab, setShowScrollToTopTab] = useState(0);
  const aboutVendor = vendorData?.aboutVendor || "";

  const queWithAns = mapAnswersToQuestions(vendorData?.questionsData, vendorData?.additionalQA);

  const services = useMemo(() => {
    const subServiceQue = queWithAns
      .filter((question) => question.questionCategory === QUESTION_CATEGORY.SUB_SERVICES)
      .filter((item) => item?.answer !== "");

    return subServiceQue || [];
  }, [queWithAns]);

  const othersQAList = useMemo(() => {
    const othersQue = queWithAns
      .filter((question) => question.questionCategory === QUESTION_CATEGORY.OTHERS)
      .filter((item) => item?.answer !== "");

    return [
      { questionLabel: "[partnered since]", answer: moment(vendorData?.createdAt).fromNow() },
      ...othersQue,
    ];
  }, [queWithAns, vendorData?.createdAt]);

  const tabsData = useMemo(() => {
    const temp = [
      {
        label: "Gallery",
        icon: <Collections />,
      },
      {
        label: "Our Specialties",
        icon: <List />,
      },
      {
        label: "Insights",
        icon: <Person />,
        TabPanel: null,
      },
      {
        label: "Reviews",
        icon: <Reviews />,
        TabPanel: null,
      },
    ];

    if (!services?.length) {
      temp.splice(1, 1);
    }

    return temp;
  }, [services?.length]);

  const handleShowScrollToTopTab = (value) => {
    if (!value) {
      setShowScrollToTopTab(true);
    } else {
      setShowScrollToTopTab(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    // Prevent default tab switching behavior
    event.preventDefault();
    setTabValue(newValue);

    if (newValue === 4) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Assuming each tab corresponds to a section with a unique ID
    const targetId = `vendor-tab-id${newValue}`;
    const headerOffset = 48;
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <SectionWrapper pt="0!important">
      <Container>
        <StyledTabs
          tabs={
            showScrollToTopTab
              ? [
                  ...tabsData,
                  {
                    label: "More Info",
                    icon: <Mail />,
                  },
                ]
              : tabsData
          }
          tabValue={tabValue}
          handleTabChange={handleTabChange}
          areaLabel="vendor-tabs"
          variant="fullWidth"
          customTabWrapperStyles={styles.tabsWrapper}
          intersectionObserverHandler={handleShowScrollToTopTab}
        />
        <VendorDetailsGallery id="vendor-tab-id0" vendorData={vendorData} />
        {services?.length ? (
          <>
            <Divider css={styles.divider} />
            <VendorDetailsServices id="vendor-tab-id1" services={services} />
          </>
        ) : null}

        <Divider css={styles.divider} />
        <VendorDetailsAbout
          id="vendor-tab-id2"
          vendorName={vendorData?.businessName}
          aboutContent={aboutVendor}
          othersQAList={othersQAList}
        />
        <Divider css={styles.divider} />
        <VendorReviews
          id="vendor-tab-id3"
          vendorId={vendorData?._id}
          reviews={reviews}
          totalCount={totalCount}
          averageRating={averageRating}
          reviewDistribution={reviewDistribution}
          customWrapperStyles={styles.contentItemWrapper}
          showHeader
          isInfiniteScroll={false}
        />
        <Divider css={styles.divider} />
      </Container>
    </SectionWrapper>
  );
}

export default VendorDetailsContentSection;
