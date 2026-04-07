import { useState } from "react";
import { useError } from "@src/hooks/useError";
import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import InviteDetailsMainSection from "./InviteDetailMainSection/InviteDetailsMainSection";
import InvitesByTypeCarousel from "../InvitesByTypeCarousel/InvitesByTypeCarousel";
import PaymentModal from "../inviteCheckout/PostPaymentModal";

function InviteDetailsContainer(props) {
  useError(props?.error);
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
      <Breadcrumbs />
      <InviteDetailsMainSection
        changePaymentStatusHandle={changePaymentStatusHandler}
        paymentDetails={paymentDetails}
        setPaymentDetails={setPaymentDetails}
        {...props}
      />
      <InvitesByTypeCarousel inviteType="similar" invites={props?.similarInvites} />
      <AreYouVendor />
      <PaymentModal
        isOpen={Boolean(paymentStatus)}
        paymentDetails={paymentDetails}
        paymentStatus={paymentStatus}
        handleClose={handleClosePaymentModal}
        changePaymentStatusHandler={changePaymentStatusHandler}
      />
    </>
  );
}

export default InviteDetailsContainer;
