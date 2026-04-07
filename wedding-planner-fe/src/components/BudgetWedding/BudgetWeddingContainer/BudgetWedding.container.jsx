import { useError } from "@src/hooks/useError";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import BudgetWeddingHero from "../BudgetWeddingHeroSection/BudgetWeddingHeroSection";
import BudgetWeddingMainSection from "../BudgetWeddingMainSection/BudgetWeddingMainSection";

function BudgetWeddingContainer({ error, vendorData }) {
  useError(error);
  return (
    <>
      <BudgetWeddingHero />
      <BudgetWeddingMainSection vendorData={vendorData} />
      <AreYouVendor />
    </>
  );
}

export default BudgetWeddingContainer;
