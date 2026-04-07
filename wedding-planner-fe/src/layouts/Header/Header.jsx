import { KeyboardArrowDown, ShoppingCartOutlined } from "@mui/icons-material";
import {
  AppBar,
  Badge,
  Box,
  Container,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { ROUTES } from "@src/lib/constants/routes";
import Link from "next/link";
import { useRouter } from "next/router";

import { useSelector } from "react-redux";
import { selectIsAuthenticated , selectUserRole } from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import { styles } from "./header.styles";
import LoginBtn from "./LoginBtn";
import MegaMenu from "./MegaMenu/MegaMenu";
import MobileHeader from "./MobileHeader/MobileHeader";

const navLinksData = [
  {
    label: "Venues",
    path: `${ROUTES.VENDOR.INDEX}/venues`,
    haveSubmenu: true,
  },
  {
    label: "Vendors",
    path: ROUTES.VENDOR.INDEX,
    haveSubmenu: true,
  },
  {
    label: "Gallery",
    path: ROUTES.GALLERY.INDEX,
    haveSubmenu: true,
  },
  {
    label: "Wedding Tales",
    path: ROUTES.WEDDING_TALES.INDEX,
    haveSubmenu: true,
  },
  {
    label: "Blogs",
    path: ROUTES.BLOG.INDEX,
    haveSubmenu: true,
  },
  {
    label: "Wedding Invites",
    path: ROUTES.INVITES.INDEX,
    haveSubmenu: true,
  },
];

function Header({ queryList = [], toggleDrawer = () => {} }) {
  const router = useRouter();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const userRole = useSelector(selectUserRole);
  const restrictedUserRole = userRole === userType.VENDOR || userRole === userType.ADMIN;
  const renderNavLink = (text, path, haveSubmenu) => (
    <Stack justifyContent="center" css={styles.linkBoxWrapper} key={text}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        className="link-box-container"
        css={styles.linkBoxContainer}
        px={2}
      >
        <Link href={path} key={path}>
          <Typography variant="p5">{text}</Typography>
        </Link>
        <KeyboardArrowDown />
      </Stack>
      {haveSubmenu && <MegaMenu whichMenu={text.toLowerCase()} />}
    </Stack>
  );

  const redirectToHome = () => {
    router.push("/");
  };

  if (!lgUp) {
    return <MobileHeader queryList={queryList} toggleDrawer={toggleDrawer} />;
  }

  return (
    <AppBar
      css={styles.wrapper}
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Container css={styles.container}>
        <Box css={styles.logoWrapper} onClick={redirectToHome}>
          <img src="/assets/images/logo/logo.png" alt="logo" />
        </Box>
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          css={styles.navLinkWrapper}
        >
          {navLinksData.map((item) => renderNavLink(item.label, item.path, item.haveSubmenu))}
        </Stack>
        <Stack direction="row" alignItems="center" justifyContent="center" spacing={2}>
          {/* <IconButton disableRipple css={styles.commonButton}>
            <LocationOn />
          </IconButton> */}
          {isAuthenticated && !restrictedUserRole && (
            <IconButton css={styles.badgeStyle} onClick={toggleDrawer}>
              <Badge badgeContent={queryList.length || 0} color="secondary">
                <ShoppingCartOutlined />
              </Badge>
            </IconButton>
          )}
          <LoginBtn />
        </Stack>
      </Container>
    </AppBar>
  );
}

export default Header;
