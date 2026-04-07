import dynamic from "next/dynamic";

const AreYouVendor = dynamic(() => import("@src/components/Vendor/AreYouVendor/AreYouVendor"));
const ServicesConsult = dynamic(() => import("../ServicesConsult/ServicesConsult"));
const VendorCategories = dynamic(() => import("../VendorCategories/VendorCategories"));
const Venues = dynamic(() => import("../Venues/Venues"));
const WeddingGallery = dynamic(() => import("../WeddingGallery/WeddingGallery"));
const WeddingTales = dynamic(() => import("../WeddingTales/WeddingTales"));
const Blogs = dynamic(() => import("../Blogs/Blogs"));
const Testimonials = dynamic(() => import("../Testimonials/Testimonials"));
const HomeHeroSection = dynamic(() => import("../HomeHeroSection/HomeHeroSection"));
// const BudgetWedding = dynamic(() => import("../BudgetWedding/BudgetWedding"));

function HomeContainer() {
  return (
    <>
      <HomeHeroSection />
      <ServicesConsult />
      <VendorCategories />
      {/* <BudgetWedding /> */}
      <Venues />
      <WeddingGallery />
      <WeddingTales />
      <Blogs />
      <AreYouVendor noBackground />
      <Testimonials />
    </>
  );
}

export default HomeContainer;
