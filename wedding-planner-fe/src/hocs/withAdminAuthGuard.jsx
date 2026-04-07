/* eslint-disable react/function-component-definition */
import AuthGuard from "@src/guards/AuthGuard";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";

const withAdminAuthGuard = (Component) => (props) => {
  const router = useRouter();
  const secretKey = router.query?.secretKey;
  const loginRedirectPathName = secretKey
    ? `/sysopdmin/${secretKey}/login`
    : ROUTES.ADMIN.LOGIN;

  return (
    <AuthGuard loginRedirectPathName={loginRedirectPathName} allowedRoles={["admin"]}>
      <Component {...props} />
    </AuthGuard>
  );
};
export default withAdminAuthGuard;
