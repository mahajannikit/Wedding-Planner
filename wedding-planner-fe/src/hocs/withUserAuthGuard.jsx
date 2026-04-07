/* eslint-disable react/function-component-definition */
import AuthGuard from "@src/guards/AuthGuard";
import { ROUTES } from "@src/lib/constants/routes";

const withUserAuthGuard = (Component) => (props) =>
  (
    <AuthGuard loginRedirectPathName={ROUTES.HOME.LOGIN} allowedRoles={["customer"]}>
      <Component {...props} />
    </AuthGuard>
  );
export default withUserAuthGuard;
