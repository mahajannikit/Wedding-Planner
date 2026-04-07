import { Divider, Stack, Typography } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";

function UserPrivacyPolicyModal({ isOpen, handleClose }) {
  return (
    <StyledModal
      modalTitle="Privacy Policy"
      open={isOpen}
      handleClose={() => {
        handleClose();
      }}
      hideCta
    >
      <Stack spacing={3} height="50vh">
        <Stack spacing={1}>
          <Typography variant="h4">1. Introduction</Typography>
          <Typography component="p" variant="p6">
            At 7VowsWed, we are committed to protecting your privacy. This Privacy Policy outlines
            how we collect, use, and safeguard your personal information when you use our website
            and services.
          </Typography>

          <Typography variant="h4">2. Information We Collect</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              <strong>Personal Information:</strong> We may collect personal information such as
              your name, email address, phone number, and payment details when you create an
              account, make a purchase, or contact us.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Non-Personal Information:</strong> We may collect non-personal information,
              such as browser type, device type, and IP address, for analytics and improving our
              services.
            </Typography>
          </Typography>

          <Typography variant="h4">3. How We Use Your Information</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              <strong>Service Delivery:</strong> We use your personal information to provide and
              improve our services, process transactions, and communicate with you.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Marketing:</strong> With your consent, we may use your information to send
              promotional materials and offers. You can opt out of these communications at any time.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Analytics:</strong> Non-personal information may be used for data analysis,
              website improvements, and understanding user behavior.
            </Typography>
          </Typography>

          <Typography variant="h4">4. Sharing Your Information</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              <strong>Third-Party Vendors:</strong> We may share your information with vendors
              listed on our platform to facilitate bookings and transactions.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Legal Compliance:</strong> We may disclose your information if required by law
              or in response to legal requests.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of
              assets, your information may be transferred as part of the business transaction.
            </Typography>
          </Typography>

          <Typography variant="h4">5. Data Security</Typography>
          <Typography component="p" variant="p6">
            We implement security measures to protect your personal information from unauthorized
            access, alteration, or destruction. However, no online service is completely secure, and
            we cannot guarantee absolute security.
          </Typography>

          <Typography variant="h4">6. Cookies</Typography>
          <Typography component="p" variant="p6">
            Our website uses cookies to enhance your user experience. Cookies are small files stored
            on your device that help us remember your preferences and improve site functionality.
            You can disable cookies through your browser settings, but this may affect your
            experience on our website.
          </Typography>

          <Typography variant="h4">7. Your Rights</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              <strong>Access:</strong> You have the right to request access to the personal
              information we hold about you.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Correction:</strong> You can request corrections to any inaccurate or
              incomplete information.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Deletion:</strong> You may request the deletion of your personal information,
              subject to certain legal obligations.
            </Typography>
          </Typography>

          <Typography variant="h4">8. Third-Party Links</Typography>
          <Typography component="p" variant="p6">
            Our website may contain links to third-party websites. We are not responsible for the
            privacy practices or content of these external sites.
          </Typography>

          <Typography variant="h4">9. Changes to This Policy</Typography>
          <Typography component="p" variant="p6">
            We may update this Privacy Policy from time to time. Any changes will be posted on this
            page, and your continued use of our services indicates your acceptance of the updated
            policy.
          </Typography>

          <Typography variant="h4">10. Contact Us</Typography>
          <Typography component="p" variant="p6">
            If you have any questions or concerns about our Privacy Policy, please contact us at
            [91098-66688].
          </Typography>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <Typography variant="h6" fontWeight={800} textAlign="center">
            IN WITNESS WHEREOF, the parties hereto have executed this Agreement as of the day and
            year first above written.
          </Typography>
          <Typography textAlign="center" variant="p6" fontWeight={700}>
            7 Vows Wed
          </Typography>
        </Stack>
      </Stack>
    </StyledModal>
  );
}

export default UserPrivacyPolicyModal;
