import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import WeddingTalesDetailsMain from "./WeddingTalesDetailsMain/WeddingTalesDetailsMain";
import WeddingTalesSimilar from "./WeddingTalesSimilar/WeddingTalesSimilar";

function WeddingTalesDetailsContainer(props) {
  return (
    <>
      <Breadcrumbs />
      <WeddingTalesDetailsMain {...props} />
      <WeddingTalesSimilar {...props} />
      <AreYouVendor />
    </>
  );
}

export default WeddingTalesDetailsContainer;
