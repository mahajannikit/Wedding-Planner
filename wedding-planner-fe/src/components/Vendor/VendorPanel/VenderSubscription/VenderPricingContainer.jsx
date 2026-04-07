import { useState } from "react";
import { useSelector } from "react-redux";

import { Container, Typography, Box, Grid } from "@mui/material";
import { selectSubscriptionActive } from "@src/store/slices/auth.slice";

import PaymentModal from "../../../Invites/inviteCheckout/PostPaymentModal";
import VenderSubscriptionContainer from "./VenderSubscriptionContainer";

function VenderPricingContainer() {
  const subscriptionActive = useSelector(selectSubscriptionActive);

  const [paymentStatus, setPaymentStatus] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);

  const handleClosePaymentModal = () => {
    setPaymentStatus(null);
  };

  const changePaymentStatusHandler = (status) => {
    setPaymentStatus(status);
  };

  const plans = {
    name: "Subscription Plan",
  };

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {subscriptionActive ? (
          <Box textAlign="center" mb={6}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              You are already Subscribed
            </Typography>
            <Typography variant="body1" color="text.secondary">
              You already have an active subscription. Thank you for being a member!
            </Typography>
          </Box>
        ) : (
          <>
            <Box textAlign="center" mb={6}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Choose Your Subscription Plan
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Unlock exclusive features and take your experience to the next level by subscribing
                to one of our plans.
              </Typography>
            </Box>

            <Grid container spacing={3} justifyContent="center">
              <Grid item xs={12} sm={6} md={4}>
                <VenderSubscriptionContainer
                  setPaymentDetails={setPaymentDetails}
                  changePaymentStatusHandler={changePaymentStatusHandler}
                  paymentDetails={paymentDetails}
                />
              </Grid>
            </Grid>
          </>
        )}
      </Container>

      {paymentStatus && (
        <PaymentModal
          isOpen={Boolean(paymentStatus)}
          paymentDetails={paymentDetails}
          paymentStatus={paymentStatus}
          handleClose={handleClosePaymentModal}
          changePaymentStatusHandler={changePaymentStatusHandler}
          plans={plans}
        />
      )}
    </>
  );
}

export default VenderPricingContainer;
