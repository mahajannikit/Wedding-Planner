import withVendorAuthGuard from "@src/hocs/withVendorAuthGuard";
import AdminVendorMainLayout from "../CommonLayout/AdminVendorMainLayout";
import { vendorSideBarData } from "../CommonLayout/data/VendorSideBarData";

const VendorMainLayout = withVendorAuthGuard((props) => {
  const { children } = props;

  return (
    <AdminVendorMainLayout vendorNavBar sideBarData={vendorSideBarData}>
      {children}
    </AdminVendorMainLayout>
  );
});

export default VendorMainLayout;
