import { Divider, Stack, Typography } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";

function VendorTermsAndConditionModal({ isOpen, handleClose }) {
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
          <Typography component="p" variant="p6">
            The Company operates a platform that connects clients seeking wedding services with
            professional vendors. This Agreement sets forth the terms and conditions under which the
            Vendor may register and use the Company’s platform.
          </Typography>
          <Typography variant="h4">2. Services Provided</Typography>
          <Typography component="p" variant="p6">
            The Company agrees to provide the Vendor with access to potential clients seeking
            wedding services. The Company will act solely as a facilitator and does not guarantee
            any specific number of clients or bookings.
          </Typography>
          <Typography variant="h4">3. Limitation of Responsibility</Typography>
          <Typography component="ul" variant="p6">
            The Company’s responsibilities are limited to providing potential client leads to the
            Vendor. The Company shall have no responsibility or liability concerning:
            <Typography component="li" variant="p6" ml={2}>
              The payment obligations of clients to the Vendor.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The behavior or conduct of clients during or after the service.
            </Typography>
          </Typography>
          <Typography variant="h4">4. Payment and Subscription Terms</Typography>
          <Typography component="ul" variant="p6">
            The Vendor agrees to pay the Company a subscription fee to register and access the
            platform.
            <Typography component="li" variant="p6" ml={2}>
              Once the subscription payment is made, it is non-refundable under any circumstances,
              including but not limited to payments made by mistake.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The Vendor acknowledges and agrees to these terms upon making the subscription
              payment.
            </Typography>
          </Typography>
          <Typography variant="h4">5. Eligibility for Registration</Typography>
          <Typography component="ul" variant="p6">
            The Vendor represents and warrants that they have no past criminal cases or ongoing
            legal actions against them
            <Typography component="li" variant="p6" ml={2}>
              Vendors with any past criminal records or current legal actions are not eligible to
              register their profile on the Company’s platform
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The Vendor must notify the Company immediately if any such issues arise after
              registration, which may result in the termination of their profile from the platform.
            </Typography>
          </Typography>
          <Typography variant="h4">6. Profile Use and Integrity</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              The Vendor is permitted to use a single profile only. Once the subscription is active,
              the Vendor cannot change the name on the profile.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The Vendor is prohibited from using any other vendor’s pictures or watermarked images
              on their profile.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              If the Company finds any such misuse, the Vendor’s ID will be blocked immediately. The
              Vendor will be given three chances to correct this. If the misuse continues, all
              services will be canceled, and the booking fees will be non-refundable.
            </Typography>
          </Typography>
          <Typography variant="h4">7. Customer Support</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              If the Vendor encounters any difficulties while registering on the website, they may
              contact the Company’s support team, which will provide solutions within 24 hours.
            </Typography>
          </Typography>
          <Typography variant="h4">8. Use of Company Name</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              The Vendor cannot represent themselves as a part of the 7 Vows Wed team.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              If the Company finds any such misrepresentation, the Vendor’s plan will be canceled,
              and further action may be taken.
            </Typography>
          </Typography>
          <Typography variant="h4">9. Assured Plan Terms</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              Vendors on the assured plan will receive three leads. Even if the Vendor has an
              existing engagement during the time a lead is provided, it will still count towards
              the three leads.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The assured plan will feature the Vendor’s profile as a top vendor, depending on the
              review system.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              The Company will assist in connecting the Vendor with clients, but has no
              responsibility after the deal is finalized between the Vendor and the client.
            </Typography>
          </Typography>
          <Typography variant="h4">10. Non-Refundable Subscription Fee</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              The subscription fee is non-refundable under any circumstances, including pandemics or
              other related situations.
            </Typography>
          </Typography>
          <Typography variant="h4">11. Accurate Information</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              The Vendor must fill out all registration details accurately and truthfully.
            </Typography>
          </Typography>
          <Typography variant="h4">12. Order Commitment</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              If the Vendor accepts an order through the Company’s website, they cannot cancel it at
              the last moment.
            </Typography>
          </Typography>
          <Typography variant="h4">13. Termination</Typography>
          <Typography component="p" variant="p6">
            The Company reserves the right to terminate the Vendor’s profile from the platform if
            the Vendor breaches any terms of this Agreement, including but not limited to the
            misrepresentation of their legal status or misuse of the profile.
          </Typography>
          <Typography variant="h4">14. Miscellaneous</Typography>
          <Typography component="ul" variant="p6">
            <Typography component="li" variant="p6" ml={2}>
              <strong>Entire Agreement:</strong> This Agreement constitutes the entire understanding
              between the parties and supersedes all prior agreements, understandings, and
              representations.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Amendments:</strong> No amendments or modifications to this Agreement shall be
              valid unless in writing and signed by both parties.
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Governing Law:</strong> This Agreement shall be governed by and construed in
              accordance with the laws of [Your State/Country].
            </Typography>
            <Typography component="li" variant="p6" ml={2}>
              <strong>Severability:</strong> If any provision of this Agreement is found to be
              invalid or unenforceable, the remaining provisions shall continue to be valid and
              enforceable.
            </Typography>
          </Typography>
        </Stack>
        <Divider />
        <Stack spacing={2}>
          <Typography variant="h6" fontWeight={800} textAlign="center">
            IN WITNESS WHEREOF, the parties hereto have executed this Agreement as of the day and
            year first above written.
          </Typography>
          <Typography textAlign="center" variant="p6" fontWeight={700} >7 Vows Wed</Typography>
        </Stack>
      </Stack>
    </StyledModal>
  );
}

export default VendorTermsAndConditionModal;
