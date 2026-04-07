/* eslint-disable no-nested-ternary */
import { Box, Button, Divider, Modal, Stack, Typography } from "@mui/material";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import { PAYMENT_STATUS, phoneNumber } from "@src/lib/constants/invites.constants";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { styles } from "./postPaymentModal.styles";

function PaymentModal({
  paymentStatus,
  changePaymentStatusHandler,
  paymentDetails,
  isOpen,
  handleClose,
  plans,
}) {
  const message = `Hello, I've just placed an order with order id: ${paymentDetails?.orderId}, I want to customize my wedding invite card.`;

  const handleClick = () => {
    if (paymentStatus === PAYMENT_STATUS.SUCCESS) {
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    } else {
      changePaymentStatusHandler(null);
    }
  };

  return (
    <Modal open={isOpen} onClose={handleClose} css={styles.modalWrapper}>
      <Box css={styles.modalContainer}>
        <Stack direction="column" alignItems="center" justifyContent="center" gap={1}>
          <Box css={styles.successImage}>
            <img
              src={`/assets/svg/${
                paymentStatus === PAYMENT_STATUS.SUCCESS ? "payment-sucess.svg" : "payment-fail.svg"
              }`}
              alt="payment-success"
            />
          </Box>
          <Typography variant="h4" fontWeight={500} color="primary">
            {paymentStatus === PAYMENT_STATUS.SUCCESS ? "Payment Successful!" : "Payment Failed!"}
          </Typography>

          <Typography variant="p5" fontWeight={500}>
            {paymentStatus === PAYMENT_STATUS.SUCCESS
              ? plans.name
                ? "Thank you for choosing our Subscription Plan"
                : "Thank you for choosing our Wedding E-Invites!"
              : "Oops! Something went wrong with your transaction."}
          </Typography>

          <>
            <Box direction="column" mt={2} css={styles.orderSummaryWrapper}>
              <Typography variant="p5" fontWeight={800} textAlign="center" gutterBottom>
                Order Summary
              </Typography>
              <Divider />
              <Stack direction="column" spacing={2} mt={2}>
                <LabelWithValueBox
                  customWrapperStyles={styles.labelBox}
                  label="Transaction ID"
                  value={paymentDetails?.transactionId || ""}
                />
                <LabelWithValueBox
                  customWrapperStyles={styles.labelBox}
                  label="Product"
                  value={paymentDetails?.inviteTitle || paymentDetails?.planName || ""}
                  href={paymentDetails?.inviteUrl}
                />
                <LabelWithValueBox
                  customWrapperStyles={styles.labelBox}
                  label="Quantity"
                  value="1"
                />
                <LabelWithValueBox
                  customWrapperStyles={styles.labelBox}
                  label="Amount"
                  value={`₹${paymentDetails?.amount || 0}`}
                />
              </Stack>
            </Box>
            {paymentStatus === PAYMENT_STATUS.FAILURE && paymentDetails?.paymentFailedMessage && (
              <StyledPara>{paymentDetails?.paymentFailedMessage}</StyledPara>
            )}
            {!plans ? (
              <Box pt={2}>
                <Button
                  variant="contained"
                  sx={{ textTransform: "capitalize" }}
                  onClick={handleClick}
                >
                  {paymentStatus === PAYMENT_STATUS.SUCCESS
                    ? "Let's chat for customization"
                    : "Try Again"}
                </Button>
              </Box>
            ) : null}
          </>
        </Stack>
      </Box>
    </Modal>
  );
}

export default PaymentModal;
