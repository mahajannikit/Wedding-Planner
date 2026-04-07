import { Container } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { useError } from "@src/hooks/useError";
import VendorReviews from "../../VendorReviews/VendorReviews";
import AreYouVendor from "../../AreYouVendor/AreYouVendor";

function VendorDetailsAllReviews({
  vendorSlug,
  reviews,
  totalCount,
  averageRating,
  reviewDistribution,
  error,
}) {
  useError(error);
  return (
    <>
      <SectionWrapper component="section">
        <Container>
          <VendorReviews
            vendorSlug={vendorSlug}
            reviews={reviews}
            totalCount={totalCount}
            averageRating={averageRating}
            reviewDistribution={reviewDistribution}
            isInfiniteScroll
            showHeader
            showBackIcon
          />
        </Container>
      </SectionWrapper>
      <AreYouVendor />
    </>
  );
}

export default VendorDetailsAllReviews;
