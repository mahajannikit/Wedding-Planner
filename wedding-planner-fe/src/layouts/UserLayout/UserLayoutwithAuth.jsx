import withUserAuthGuard from "@src/hocs/withUserAuthGuard";
import { Box } from "@mui/material";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const UserLayoutWithAuth = withUserAuthGuard((props) => {
  const { children, hideFooter } = props;

  return (
    <Box component="main">
      <Header />
      <Box marginTop={{ xs: "65px", sm: "80px" }}>{children}</Box>
      {!hideFooter && <Footer />}
    </Box>
  );
});

export default UserLayoutWithAuth;
