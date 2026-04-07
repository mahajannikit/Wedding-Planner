/* eslint-disable no-plusplus */
import { useError } from "@src/hooks/useError";
import { VendorPanelSectionWrapper } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";
import { selectUserData } from "@src/store/slices/auth.slice";
import VendorReviews from "../../VendorReviews/VendorReviews";

function VendorPanelReviews({ reviews, totalCount, averageRating, reviewDistribution, error }) {
  useError(error);
  const user = useSelector(selectUserData);

  return (
    <VendorPanelSectionWrapper component="section">
      <VendorReviews
        vendorId={user?._id}
        reviews={reviews}
        totalCount={totalCount}
        averageRating={averageRating}
        reviewDistribution={reviewDistribution}
        showHeader={false}
        isInfiniteScroll
      />
    </VendorPanelSectionWrapper>
  );
}

export default VendorPanelReviews;
