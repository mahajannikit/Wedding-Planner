import { Divider, Stack, Typography } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";

function TermsAndConditionModal({ isOpen, handleClose }) {
  return (
    <StyledModal
      modalTitle="Terms And Conditions"
      open={isOpen}
      handleClose={() => {
        handleClose();
      }}
      hideCta
    >
      <Stack spacing={3} height="50vh">
        <Stack spacing={1}>
          <Typography variant="h4">1. Introduction</Typography>
          <Typography component="p" variant="body1">
            Welcome to 7VowsWed. By accessing our website and using our services, you agree to
            comply with and be bound by the following terms and conditions. If you do not agree with
            these terms, please do not use our services.
          </Typography>

          <Typography variant="h4">2. Services Provided</Typography>
          <Typography component="p" variant="body1">
            7VowsWed is a vendor-based wedding platform that connects clients with various wedding
            service providers. We facilitate the process of finding and booking vendors, but we do
            not guarantee the quality or performance of any vendor services.
          </Typography>

          <Typography variant="h4">3. User Responsibilities</Typography>
          <Typography component="ul" variant="body1">
            <Typography component="li" variant="body1" ml={2}>
              <strong>Account Creation:</strong> You may be required to create an account to access
              certain features. You are responsible for maintaining the confidentiality of your
              account information.
            </Typography>
            <Typography component="li" variant="body1" ml={2}>
              <strong>Accurate Information:</strong> You agree to provide accurate and up-to-date
              information when using our services.
            </Typography>
            <Typography component="li" variant="body1" ml={2}>
              <strong>Prohibited Activities:</strong> You may not use our website for any illegal or
              unauthorized purpose. This includes, but is not limited to, attempting to interfere
              with the website’s functionality or using it to defraud other users.
            </Typography>
          </Typography>

          <Typography variant="h4">4. Vendor Responsibilities</Typography>
          <Typography component="p" variant="body1">
            Vendors listed on 7VowsWed are responsible for the services they provide. Vendors must
            honor their commitments and adhere to the agreed-upon terms with clients.
          </Typography>

          <Typography variant="h4">5. Payment Terms</Typography>
          <Typography component="ul" variant="body1">
            <Typography component="li" variant="body1" ml={2}>
              <strong>Service Fees:</strong> Some services provided by 7VowsWed may require payment.
              These fees will be clearly stated, and payment is due before the service is rendered.
            </Typography>
            <Typography component="li" variant="body1" ml={2}>
              <strong>Refunds:</strong> Refund policies for vendor services are determined by the
              respective vendors. 7VowsWed does not issue refunds for vendor services.
            </Typography>
          </Typography>

          <Typography variant="h4">6. Limitation of Liability</Typography>
          <Typography component="p" variant="body1">
            7VowsWed is not liable for any damages arising from the use of our website or services,
            including but not limited to direct, indirect, incidental, or consequential damages.
          </Typography>

          <Typography variant="h4">7. Intellectual Property</Typography>
          <Typography component="p" variant="body1">
            All content on the 7VowsWed website, including text, graphics, logos, and images, is the
            intellectual property of 7VowsWed and protected by copyright laws. You may not
            reproduce, distribute, or create derivative works from this content without our express
            permission.
          </Typography>

          <Typography variant="h4">8. Termination</Typography>
          <Typography component="p" variant="body1">
            We reserve the right to terminate your access to 7VowsWed at any time, without notice,
            for conduct that we believe violates these terms or is harmful to other users.
          </Typography>

          <Typography variant="h4">9. Changes to Terms</Typography>
          <Typography component="p" variant="body1">
            7VowsWed may update these terms and conditions at any time. Any changes will be posted
            on this page, and your continued use of the website signifies your acceptance of the
            updated terms.
          </Typography>

          <Typography variant="h4">10. Governing Law</Typography>
          <Typography component="p" variant="body1">
            These terms and conditions are governed by the laws of India, and any disputes will be
            resolved in the courts of India.
          </Typography>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <Typography variant="h6" fontWeight={800} textAlign="center">
            IN WITNESS WHEREOF, the parties hereto have executed this Agreement as of the day and
            year first above written.
          </Typography>
          <Typography textAlign="center" variant="body1" fontWeight={700}>
            7 Vows Wed
          </Typography>
        </Stack>
      </Stack>
    </StyledModal>
  );
}

export default TermsAndConditionModal;
