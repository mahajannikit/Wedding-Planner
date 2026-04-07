import VendorEnquiries from "@src/components/Vendor/VendorPanel/VendorEnquiries/VendorEnquiries";
import { useState } from "react";
import CommonLayout from "../Common/CommonLayout";

function AdminEnquiryPage({ enquiries, totalCount, error }) {
  const [queryEmailOrUserId, setQueryEmailOrUserId] = useState("");
  const searchQueryByEmailOrUserId = (data) => {
    setQueryEmailOrUserId(data);
  };
  return (
    <CommonLayout
      title="Enquiries"
      searchPlaceholder="Search enquiries"
      searchHandler={searchQueryByEmailOrUserId}
      apiEndPoint="query/get-all-queries"
    >
      <VendorEnquiries
        queries={enquiries}
        searchTerm={queryEmailOrUserId}
        totalCount={totalCount}
        error={error}
        noSectionPadding
      />
    </CommonLayout>
  );
}

export default AdminEnquiryPage;
