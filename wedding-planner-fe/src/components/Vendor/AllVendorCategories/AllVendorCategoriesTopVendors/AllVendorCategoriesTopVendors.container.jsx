import React from "react";
import { useCategoriesAndSubCategories } from "@src/hooks/useCategory";
import AllVendorCategoriesTopVendorsCarousel from "./AllVendorCategoriesTopVendorsCarousel";

function AllVendorCategoriesTopVendorsContainer({ vendorData, topVendors, budgetWedding = false }) {
  const { allVendorCategories } = useCategoriesAndSubCategories();

  return (
    <>
      {topVendors && topVendors.length > 0 && (
        <AllVendorCategoriesTopVendorsCarousel
          allVendors={topVendors}
          highlightText="All Categories"
          title="Top Vendors Across All Categories"
          subTitle="Discover the best of the best in our comprehensive list of top vendors. From photographers to florists, these professionals have been handpicked based on their exceptional service, creativity, and customer satisfaction. Explore this elite group and find the perfect vendor to make your event truly unforgettable."
        />
      )}
      {allVendorCategories
        ?.filter((ctg) => (budgetWedding ? ctg.isPrimary : ctg.isFeatured))
        .map((slide) => (
          <AllVendorCategoriesTopVendorsCarousel
            budgetWedding
            allVendors={vendorData}
            key={slide._id} // Using _id as the key for uniqueness
            vendorCategoryId={slide._id}
            highlightText={slide.categoryName.toLowerCase()}
            title={`Top Vendors in ${slide.categoryName.toLowerCase()} category`}
            subTitle={slide.description}
          />
        ))}
    </>
  );
}

export default AllVendorCategoriesTopVendorsContainer;
