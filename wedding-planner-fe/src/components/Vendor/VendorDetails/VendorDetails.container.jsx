import { useEffect, useMemo, useState } from "react";
import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";

import { useVendorIncrementView } from "@src/services/api/view.service";
import { useSelector } from "react-redux";
import { selectUserData } from "@src/store/slices/auth.slice";
import { QUERY_TYPE } from "@src/lib/constants/modalType.constants";
import VendorDetailsHeroSection from "./VendorDetailsHeroSection/VendorDetailsHeroSection";
import VendorDetailsContentSection from "./VendorDetailsContentSection/VendorDetailsContentSection";
import AllVendorCategoriesTopVendorsCarousel from "../AllVendorCategories/AllVendorCategoriesTopVendors/AllVendorCategoriesTopVendorsCarousel";
import AreYouVendor from "../AreYouVendor/AreYouVendor";
import VendorDetailsEnquiryModal from "./VendorDetailsEnquiryModal/VendorDetailsEnquiryModal";
import VendorCallChatModal from "./VendorDetailsEnquiryModal/VendorCallChatModal";

function VendorDetailsContainer({
  vendorData,
  reviews,
  totalCount,
  averageRating,
  reviewDistribution,
  similarVendors,
}) {
  const [enquiryModalType, setEnquiryModalType] = useState(null);
  const [openCallChatModal, setOpenCallChatModal] = useState(false);
  const { mutateAsync: incrementView } = useVendorIncrementView();
  const userData = useSelector(selectUserData);

  useEffect(() => {
    const timeout = setTimeout(() => incrementView({ vendorId: vendorData?._id }), 5000);
    return () => clearTimeout(timeout);
  }, [vendorData?._id, incrementView]);
  const handleEnquiryModalOpen = (whichModal) => {
    setEnquiryModalType(whichModal);
  };
  const handleEnquiryModalClose = () => setEnquiryModalType(null);

  const vendorCategoryName = useMemo(() => {
    if (vendorData) {
      return (vendorData?.categoryData?.length && vendorData?.categoryData[0]?.categoryName) || "";
    }

    return "";
  }, [vendorData]);
  const handleVendorCallChatModal = () => {
    setOpenCallChatModal(!openCallChatModal);
  };
  const handleOpenCallChatModal = () => {
    handleEnquiryModalOpen(QUERY_TYPE.CALL_CHAT);
  };
  return (
    vendorData && (
      <>
        <Breadcrumbs />
        <VendorDetailsHeroSection
          vendorData={vendorData}
          handleEnquiryModalOpen={handleEnquiryModalOpen}
          handleCallChatModal={userData ? handleVendorCallChatModal : handleOpenCallChatModal}
          userData={userData}
        />
        <VendorDetailsContentSection
          vendorData={vendorData}
          reviews={reviews}
          totalCount={totalCount}
          averageRating={averageRating}
          reviewDistribution={reviewDistribution}
          handleEnquiryModalOpen={handleEnquiryModalOpen}
        />
        <AllVendorCategoriesTopVendorsCarousel
          allVendors={similarVendors}
          highlightText={vendorCategoryName.toLowerCase()}
          title={`Discover More in This ${vendorCategoryName.toLowerCase()} category`}
          subTitle="Expand your horizons with a variety of expert vendors."
          pt="0!important"
        />
        <AreYouVendor />
        <VendorDetailsEnquiryModal
          vendorData={vendorData}
          enquiryModalType={enquiryModalType}
          handleModalClose={handleEnquiryModalClose}
          handleCallChatModal={() => setOpenCallChatModal(!openCallChatModal)}
        />
        {openCallChatModal && (
          <VendorCallChatModal
            handleClose={() => setOpenCallChatModal(!openCallChatModal)}
            isOpen={openCallChatModal}
            vendorData={vendorData}
            userData={userData}
          />
        )}
      </>
    )
  );
}

export default VendorDetailsContainer;
