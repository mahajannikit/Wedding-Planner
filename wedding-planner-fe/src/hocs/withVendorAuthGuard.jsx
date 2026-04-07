/* eslint-disable react/function-component-definition */
import AuthGuard from "@src/guards/AuthGuard";
import { ROUTES } from "@src/lib/constants/routes";

const withVendorAuthGuard = (Component) => (props) =>
  (
    <AuthGuard loginRedirectPathName={ROUTES.VENDOR.LOGIN} allowedRoles={["vendor"]}>
      <Component {...props} />
    </AuthGuard>
  );
export default withVendorAuthGuard;
