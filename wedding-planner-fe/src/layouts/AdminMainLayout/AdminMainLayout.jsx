import withAdminAuthGuard from "@hocs/withAdminAuthGuard";

import { adminSideBarData } from "../CommonLayout/data/AdminSideBarData";
import AdminVendorMainLayout from "../CommonLayout/AdminVendorMainLayout";

const AdminMainLayout = withAdminAuthGuard((props) => {
  const { children } = props;

  return <AdminVendorMainLayout sideBarData={adminSideBarData}>{children}</AdminVendorMainLayout>;
});

export default AdminMainLayout;
