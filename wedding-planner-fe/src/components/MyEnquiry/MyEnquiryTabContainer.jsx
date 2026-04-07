import { useState } from "react";
import StyledTabs from "../Global/Mui/StyledTabs";
import TabPanel from "../Global/Mui/TabPanel";
import { styles } from "./myEnquiry.styles";
import CallChatTabPanel from "./MyEnquiryTabs/CallChatTabPanel";
import BookingTabPanel from "./MyEnquiryTabs/BookingTabPanel";
import BudegtWeddingTabPanel from "./MyEnquiryTabs/BudgetWeddingTabPanel";
import SupportTabPanel from "./MyEnquiryTabs/SupportTabPanel";

const tabsData = [
  {
    label: "Call/Chat",
  },
  {
    label: "Booking",
  },
  {
    label: "Budget Wedding",
  },
  {
    label: "Support",
  },
];
function MyEnquiryTabContainer({
  budgetWeddingQueries = [],
  callChatQueries = [],
  bookingQueries = [],
  supportQueries = [],
}) {
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  return (
    <>
      <StyledTabs
        tabs={tabsData}
        tabValue={tabValue}
        handleTabChange={handleTabChange}
        variant="fullWidth"
        areaLabel="enquiry-tabs"
        customTabWrapperStyles={styles.tabsWrapper}
      />
      <TabPanel value={tabValue} index={0} areaLabel="enquiry-tabs" css={styles.tabPanelWrapper}>
        <CallChatTabPanel callChatData={callChatQueries} />
      </TabPanel>
      <TabPanel value={tabValue} index={1} areaLabel="enquiry-tabs" css={styles.tabPanelWrapper}>
        <BookingTabPanel bookingData={bookingQueries} />
      </TabPanel>
      <TabPanel value={tabValue} index={2} areaLabel="enquiry-tabs" css={styles.tabPanelWrapper}>
        <BudegtWeddingTabPanel budgetWeddingData={budgetWeddingQueries} />
      </TabPanel>
      <TabPanel value={tabValue} index={3} areaLabel="enquiry-tabs" css={styles.tabPanelWrapper}>
        <SupportTabPanel supportData={supportQueries} />
      </TabPanel>
    </>
  );
}

export default MyEnquiryTabContainer;
