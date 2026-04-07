import NoAuthGuard from "@src/guards/NoAuthGuard";
/* eslint-disable react/function-component-definition */

const withoutAuth = (Component) => (props) =>
  (
    <NoAuthGuard>
      <Component {...props} />
    </NoAuthGuard>
  );

export default withoutAuth;
