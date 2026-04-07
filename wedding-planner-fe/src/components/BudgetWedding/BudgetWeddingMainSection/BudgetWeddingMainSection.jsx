import { generateRandomKey } from "@src/utils/generate.utils";
import BudgetWeddingListingSection from "./BudgetWeddingListingSection";

function BudgetWeddingMainSection({ vendorData }) {
  return Object.keys(vendorData)?.map((item) => (
    <BudgetWeddingListingSection
      key={generateRandomKey()}
      categoryName={item}
      vendorData={vendorData[item]?.result}
      highlightText={item}
      title={`Top Vendors in ${item} category`}
    />
  ));
}

export default BudgetWeddingMainSection;
