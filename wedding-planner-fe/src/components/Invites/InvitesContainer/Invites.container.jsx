/* eslint-disable react/destructuring-assignment */
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";
import { useState } from "react";
import Breadcrumbs from "../../Global/Breadcrumbs/Breadcrumbs";
import InvitesByTypeCarousel from "../InvitesByTypeCarousel/InvitesByTypeCarousel";
import InvitesHeroSection from "../InvitesHeroSection/InvitesHeroSection";
import AreYouVendor from "../../Vendor/AreYouVendor/AreYouVendor";
import PaymentModal from "../inviteCheckout/PostPaymentModal";

function InvitesContainer(props) {
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const handleClosePaymentModal = () => {
    setPaymentStatus(null);
  };

  const changePaymentStatusHandler = (status) => {
    setPaymentStatus(status);
  };

  return (
    <>
      <InvitesHeroSection />
      <Breadcrumbs />
      <InvitesByTypeCarousel
        inviteType={INVITES_TYPE.WEDDING_CARD}
        invites={props[INVITES_TYPE.WEDDING_CARD]}
        totalCount={props[`${INVITES_TYPE.WEDDING_CARD}TotalCount`]}
        changePaymentStatusHandle={changePaymentStatusHandler}
        paymentDetails={paymentDetails}
        setPaymentDetails={setPaymentDetails}
      />
      <InvitesByTypeCarousel
        inviteType={INVITES_TYPE.SAVE_THE_DATE}
        invites={props[INVITES_TYPE.SAVE_THE_DATE]}
        totalCount={props[`${INVITES_TYPE.SAVE_THE_DATE}TotalCount`]}
        changePaymentStatusHandle={changePaymentStatusHandler}
        paymentDetails={paymentDetails}
        setPaymentDetails={setPaymentDetails}
      />
      <InvitesByTypeCarousel
        inviteType={INVITES_TYPE.VIDEO_CARD}
        invites={props[INVITES_TYPE.VIDEO_CARD]}
        totalCount={props[`${INVITES_TYPE.VIDEO_CARD}TotalCount`]}
        changePaymentStatusHandle={changePaymentStatusHandler}
        paymentDetails={paymentDetails}
        setPaymentDetails={setPaymentDetails}
      />
      <AreYouVendor />
      {Boolean(paymentStatus) && (
        <PaymentModal
          isOpen={Boolean(paymentStatus)}
          paymentDetails={paymentDetails}
          paymentStatus={paymentStatus}
          handleClose={handleClosePaymentModal}
          changePaymentStatusHandler={changePaymentStatusHandler}
        />
      )}
    </>
  );
}

export default InvitesContainer;
